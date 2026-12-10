#include <algorithm>
#include <chrono>
#include <cstdint>
#include <cstdlib>
#include <iomanip>
#include <iostream>
#include <random>
#include <stdexcept>
#include <tuple>
#include <vector>
using I=std::int64_t; using U=std::uint32_t;
using Clock=std::chrono::steady_clock;
struct Tx {U from,to; I value;};
struct Acc {I d=0,m=0; bool used=false;};
struct Row {U key; I d,m; bool operator==(const Row&) const=default;};
using Root=std::vector<Row>; using State=std::vector<I>;
static void require(bool ok){ if(!ok) throw std::runtime_error("differential check failed"); }
// Input contract: no fees, distinct endpoints, nonnegative integer amounts and no overflow.
bool replay(State& b,const std::vector<Tx>& pay){
    for(auto p:pay) {
        if(b[p.from]<p.value)return false;
        b[p.from]-=p.value;b[p.to]+=p.value;
    }
    return true;
}
Root make_root(const std::vector<Tx>& pay,U n,std::size_t from,std::size_t to){
    std::vector<Acc> v(n); std::vector<U> keys;
    auto add=[&](U k,I value) {
        auto& a=v[k];
        if(!a.used){a.used=true;keys.push_back(k);}
        a.d+=value;
        if(a.d < -a.m)a.m=-a.d;
    };
    for(std::size_t j=from;j<to;j++){auto p=pay[j];add(p.from,-p.value);add(p.to,p.value);}
    std::sort(keys.begin(),keys.end());
    Root r;r.reserve(keys.size());
    for(U k:keys)if(v[k].d || v[k].m)r.push_back({k,v[k].d,v[k].m});
    return r;
}
bool apply_root(State& b,const Root& r){
    for(auto a:r)if(b[a.key]<a.m)return false;
    for(auto a:r)b[a.key]+=a.d;
    return true;
}
Root compose(const Root&a,const Root&b){
    Root c;c.reserve(a.size()+b.size());std::size_t i=0,j=0;
    while(i<a.size()||j<b.size()){
        if(j==b.size()||(i<a.size()&&a[i].key<b[j].key))c.push_back(a[i++]);
        else if(i==a.size()||b[j].key<a[i].key)c.push_back(b[j++]);
        else {auto x=a[i++],y=b[j++];I d=x.d+y.d,m=std::max(x.m,y.m-x.d);if(d||m)c.push_back({x.key,d,m});}
    }
    return c;
}
I total(const State& s) {I h=0;for(U i=0;i<s.size();i++)h+=s[i]*(i%237+1);return h;}
volatile I checksum=0;
double ms(Clock::time_point t){return std::chrono::duration<double,std::milli>(Clock::now()-t).count();}
double median(std::vector<double> x){std::sort(x.begin(),x.end());return x[x.size()/2];}
void explain_math_checks(){
    std::mt19937 rng(32916);std::uint64_t nx=0,ns=0,nr=0;
    auto draw=[&](U n)->U{return rng()%n;};
    for(int t=0;t<10000;t++){
        U n=2+draw(14), len=draw(65);
        std::vector<Tx> pay;
        for(U j=0;j<len;j++){U a=draw(n),b=draw(n-1);if(b>=a)b++;pay.push_back({a,b,1+draw(12)});}
        auto root=make_root(pay,n,0,len);
        for(U k=0;k<=len;k++){
            require(compose(make_root(pay,n,0,k),make_root(pay,n,k,len))==root);ns++;
        }
        State exact(n,0);
        for(auto a:root)exact[a.key]=a.m;
        for(int j=0;j<8;j++){
            State initial=exact;
            if(j<6)for(auto& i:initial)i=draw(j%2?80:12);
            if(j==7&&!root.empty()){auto a=root[draw(root.size())];if(a.m>0)initial[a.key]--;}
            auto native=initial, bm=initial;
            bool x=replay(native,pay),y=apply_root(bm,root);
            require(x==y && (x? native==bm: initial==bm));
            nx++;nr+=!x;
        }
    }
    std::cout<<"random_batches=10000 exact_seed_checks="<<nx<<" rejected_cases="<<nr<<" exact_split_checks="<<ns<<'\n';
}
void benchmark(const char* name,U n,U m,bool disjoint){
    std::mt19937 rng(7173);
    std::vector<Tx> pay;pay.reserve(m);
    for(U j=0;j<m;j++){
        U a,b;if(disjoint){a=2*j;b=2*j+1;if(rng()&1)std::swap(a,b);}
        else{a=rng()%n;b=rng()%(n-1);if(b>=a)b++;}
        pay.push_back({a,b,1+(I)(rng()%100)});
    }
    Root ref=make_root(pay,n,0,m); State seed(n,0);
    for(auto a:ref)seed[a.key]=a.m;
    State expected=seed;require(replay(expected,pay));
    auto target=total(expected);
    std::vector<double> build, raw, check, compare;
    for(int i=-5;i<31;i++){
        auto begin=Clock::now();auto made=make_root(pay,n,0,m);auto tb=ms(begin);
        begin=Clock::now();require(made==ref);auto tc=ms(begin);
        auto nativ=seed,bm=seed;double tr,ta;
        auto raw_job=[&](){auto t=Clock::now();bool ok=replay(nativ,pay);tr=ms(t);require(ok);};
        auto bm_job=[&](){auto t=Clock::now();bool ok=apply_root(bm,ref);ta=ms(t);require(ok);};
        if(i&1){raw_job();bm_job();}else{bm_job();raw_job();}
        require(bm==expected&&nativ==expected&&total(bm)==target);
        checksum=target;
        if(i>=0){build.push_back(tb);raw.push_back(tr);check.push_back(ta);compare.push_back(tc);}
    }
    std::cout<<name<<" tx="<<m<<" accounts="<<n<<" touched="<<ref.size()
    <<" raw_payload_bytes="<<std::uint64_t(m)*16<<" summary_payload_bytes="<<ref.size()*20
    <<" replay_ms="<<median(raw)<<" build_ms="<<median(build)<<" trusted_check_apply_ms="<<median(check)
    <<" compare_to_rebuilt_ms="<<median(compare)<<'\n';
}
int main(int argc,char** argv){
    U m=argc>1?(U)std::strtoul(argv[1],nullptr,10):250000;
    if(m<100||m>1000000)throw std::runtime_error("tx count outside benchmark bounds");
    std::cout<<std::fixed<<std::setprecision(6);
    explain_math_checks();
    benchmark("hot",64,m,false);
    benchmark("mixed",16384,m,false);
    benchmark("all_distinct",2*m,m,true);
}
