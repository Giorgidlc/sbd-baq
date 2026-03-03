_$: s("sbd!4").room(.2).duck("2:3:4").duckatt(.2).degradeBy("0")
_$: s("hh(3,8), clap")

_$: n(irand(8).seg(16).add("<0 2 4 8 10>")).scale("G:minor").s("saw").o(2).lpf(900).lpq(8).lpenv(slider(1.65,0,2)).trans(-14).detune(8)
   .rib(10,8)
_$: n(irand(4).seg(16)).scale("c:minor").s("supersaw").o(2).lpf(800).lpq(12)
  .fm(time).fmenv(time).vibmod(10)
  .lpenv(slider(1.1,0,2)).trans(-12).jux(rev)
_$: s("<~ crow? ~!6>").room(1)

_$: s("pink").att(.2).o(4).gain(rand.range(.2 , .5))

_$: s("[bd <hh ~>]*2").bank("tr909").dec(.4)
_$: s("hh*8").degradeBy(0.2).o(3)

_$: n("0 1 [4 2] [1,3*2]").sound("jazz").room(tri.range(0,1).fast(4))

_$: "<<[e3 ~]*4 g2*3> [d3 b2] ~ [a2 [~ a2]] >*2".clip(.9).note().fm(2).gain(.5)
_$: n("<0@7 1 2@4>".pick([
  "<<0 ~>,<1 ~>,<~ 2>>*16",
  "<0,1,2>*12",
  "<0,[~ 1@10],[~@2 2@10]>*6"])
).chord("<0@2 1>/4".pick(["<~ <[Am ~]*2 <G C>>>*4","<Em <F Am>>"])).anchor("g4").voicing()
  .s('gm_electric_guitar_muted')

_$: n("<0@8 1@4>".pick(["<7 <4 8> 6 4>","<7 6 8 7>"])).scale("a4:minor").s('sine')
    .attack(.3).release(.3).gain(.3).hpf(1000)
  .vib(5).vibmod(.2).trem(10)

_$: n("<0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17>").s("cajon").room(.2).gain(.7).fast(12)
  
_$: n("<<3 4> _@2 [~ 3] <4 2> [~ 3] [2 1] 0 <-1 -2> 0 <-1 0> [1 2] -1 0>/2")
  .scale("c3:major").n("<0 1>/16").s("psaltery_pluck").fast(12)

_$: n("<[0,4,6] [0,3,6] [0,2,5]>/16").scale("c2:major").adsr([.5,0,1,.5])
  .s("harmonica_soft").n("<1 2 3 4 5>/16").room(.8).gain("<.2 .1 .15 .1>/16").fast(12)