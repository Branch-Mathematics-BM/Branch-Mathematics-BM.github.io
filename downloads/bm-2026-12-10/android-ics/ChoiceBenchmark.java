import android.util.SparseBooleanArray;
import java.util.*;
import java.lang.reflect.Field;

public final class ChoiceBenchmark {
  interface MapLike {
    boolean get(int k, boolean fallback);
    void put(int k, boolean v);
    void delete(int k);
    void clear();
    int size();
    long ordered();
    long bytes() throws Exception;
  }
  static long fold(long h,int k,boolean v){return h*1000003L+2L*k+(v?1:0);}
  static class Aosp implements MapLike {
    final SparseBooleanArray x;
    Aosp(int cap){x=new SparseBooleanArray(cap);}
    public boolean get(int k,boolean f){return x.get(k,f);}
    public void put(int k,boolean v){x.put(k,v);}
    public void delete(int k){x.delete(k);}
    public void clear(){x.clear();}
    public int size(){return x.size();}
    public long ordered(){long h=0;for(int j=0;j<x.size();j++)h=fold(h,x.keyAt(j),x.valueAt(j));return h;}
    public long bytes() throws Exception {
      Field k=SparseBooleanArray.class.getDeclaredField("mKeys"),v=SparseBooleanArray.class.getDeclaredField("mValues");
      k.setAccessible(true);v.setAccessible(true);
      return ((int[])k.get(x)).length*4L+((boolean[])v.get(x)).length;
    }
  }
  static class Dense implements MapLike {
    final long[] present,truth; final int bound; int count;
    Dense(int n){bound=n;present=new long[(n+63)/64];truth=new long[present.length];}
    void valid(int k){if(k<0||k>=bound)throw new IllegalArgumentException("Outside declared key range");}
    long mask(int k){return 1L<<(k&63);}
    public boolean get(int k,boolean f){valid(k);long b=mask(k);int i=k>>>6;return (present[i]&b)==0?f:(truth[i]&b)!=0;}
    public void put(int k,boolean v){valid(k);long b=mask(k);int i=k>>>6;if((present[i]&b)==0)count++;present[i]|=b;if(v)truth[i]|=b;else truth[i]&=~b;}
    public void delete(int k){valid(k);long b=mask(k);int i=k>>>6;if((present[i]&b)!=0)count--;present[i]&=~b;truth[i]&=~b;}
    public void clear(){Arrays.fill(present,0);Arrays.fill(truth,0);count=0;}
    public int size(){return count;}
    public long ordered(){long h=0;for(int w=0;w<present.length;w++)for(long m=present[w];m!=0;m&=m-1){int bit=Long.numberOfTrailingZeros(m);h=fold(h,64*w+bit,(truth[w]&(1L<<bit))!=0);}return h;}
    public long bytes(){return 16L*present.length;}
  }
  static long verify(MapLike a,MapLike b,int n){
    if(a.size()!=b.size()||a.ordered()!=b.ordered())throw new AssertionError("enumeration");
    long calls=0;
    for(int k=0;k<n;k++)for(boolean f:new boolean[]{false,true}){if(a.get(k,f)!=b.get(k,f))throw new AssertionError("lookup");calls++;}
    return calls;
  }
  static final class Block{
    boolean clear; final TreeMap<Integer,Integer> last=new TreeMap<>();
    void add(int key,int action){if(action==4){clear=true;last.clear();}else last.put(key,action);}
    void apply(MapLike m){if(clear)m.clear();for(Map.Entry<Integer,Integer> e:last.entrySet())operate(m,e.getKey(),e.getValue());}
    Block then(Block b){
      Block c=new Block();
      if(!b.clear){c.clear=clear;c.last.putAll(last);}
      else c.clear=true;
      c.last.putAll(b.last);return c;
    }
  }
  static void operate(MapLike m,int k,int op){if(op==4)m.clear();else if(op==0)m.delete(k);else m.put(k,op==2);}
  static long exact(){
    Random r=new Random(488);int n=130;
    MapLike a=new Aosp(n), b=new Dense(n);
    long ncheck=0;
    a.put(64,false);b.put(64,false);
    if(a.get(64,true)||!a.get(63,true)||b.get(64,true)||!b.get(63,true))throw new AssertionError("false vs absent");
    for(int run=0;run<120;run++){
      Block first=new Block(),second=new Block();
      int[] keys=new int[160],ops=new int[160];
      for(int j=0;j<keys.length;j++){keys[j]=r.nextInt(n);ops[j]=r.nextInt(101)==0?4:r.nextInt(3);(j<80?first:second).add(keys[j],ops[j]);}
      for(int init=0;init<4;init++){
        a.clear();b.clear();
        for(int k=0;k<n;k++)if((k+init)%4!=0){a.put(k,((k+init)&1)!=0);b.put(k,((k+init)&1)!=0);}
        for(int j=0;j<keys.length;j++)operate(a,keys[j],ops[j]);
        first.then(second).apply(b);ncheck+=verify(a,b,n);
      }
    }
    return ncheck;
  }
  static volatile long sink;
  static double time(MapLike m,int[] keys,int[] ops) {
    long h=0;long start=System.nanoTime();
    for(int j=0;j<keys.length;j++){
      int k=keys[j], op=ops[j];
      if(op<=2)operate(m,k,op);
      else h=h*101+(m.get(k,(j&1)==0)?1:0);
    }
    if(h!=expected)throw new AssertionError("timed digest mismatch");
    sink=h;
    return (System.nanoTime()-start)/1e6;
  }
  static long expected;
  static long fingerprint(MapLike m,int[] keys,int[] ops){
    long h=0;for(int j=0;j<keys.length;j++){int k=keys[j],op=ops[j];if(op<=2)operate(m,k,op);else h=h*101+(m.get(k,(j&1)==0)?1:0);}return h;
  }
  static MapLike filled(boolean dense,int n,int active,int cap){
    MapLike m=dense?new Dense(n):new Aosp(cap);
    for(int k=0;k<active;k++)m.put(k*(n/active),(k&1)==0);return m;
  }
  static void bench(String label,int n,int active,int entries) throws Exception{
    Random r=new Random(777);int[] keys=new int[entries],ops=new int[entries];
    for(int j=0;j<entries;j++){keys[j]=r.nextInt(active)*(n/active);int p=r.nextInt(10);ops[j]=p<2?r.nextInt(3):3;}
    MapLike reference=filled(false,n,active,active);expected=fingerprint(reference,keys,ops);long f=reference.ordered();
    double[][] t={new double[7],new double[7]};long[] bytes=new long[2];int[] count=new int[2];
    for(int rep=-5;rep<7;rep++)for(int phase=0;phase<2;phase++){
      int j=(rep+phase+10)&1;
      MapLike m=filled(j==1,n,active,active);
      double ms=time(m,keys,ops);
      if(m.ordered()!=f||m.size()!=reference.size())throw new AssertionError("benchmark final mismatch");
      if(rep>=0)t[j][rep]=ms;bytes[j]=m.bytes();count[j]=m.size();
    }
    Arrays.sort(t[0]);Arrays.sort(t[1]);
    System.out.printf(Locale.ROOT,"%s domain=%d touched_keys=%d live=%d ops=%d backing_bytes_aosp=%d backing_bytes_bm=%d median_ms_aosp=%.3f median_ms_bm=%.3f%n",
      label,n,active,count[0],entries,bytes[0],bytes[1],t[0][3],t[1][3]);
  }
  public static void main(String[] args)throws Exception{
    int total=args.length>0?Integer.parseInt(args[0]):1000000;
    System.out.println("host="+System.getProperty("java.runtime.version")+" exact_lookup_checks="+exact());
    bench("dense",65536,65536,total);
    bench("sparse_in_large_domain",65536,256,total);
  }
}
