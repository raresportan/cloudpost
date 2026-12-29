import Foundation
import AppKit

// Compute clipping boundaries for the overlapping game layers. Each new
// strip covers the previous strip below a low-contrast path.
let w=724, h=500, overlap=82
struct Strip {
 let pixels:[UInt8]
 init(_ i:Int){
  let image=NSImage(contentsOfFile:"src/ridge\(i).png")!.cgImage(forProposedRect:nil,context:nil,hints:nil)!
  var bytes=[UInt8](repeating:0,count:w*h*4)
  bytes.withUnsafeMutableBytes { raw in
   let c=CGContext(data:raw.baseAddress,width:w,height:h,bitsPerComponent:8,bytesPerRow:4*w,space:CGColorSpaceCreateDeviceRGB(),bitmapInfo:CGImageAlphaInfo.noneSkipLast.rawValue)!
   c.interpolationQuality = .high
   c.draw(image,in:CGRect(x:0,y:0,width:w,height:h))
  }
  pixels=bytes
 }
}
func boundary(_ top:Strip,_ bottom:Strip)->[Int] {
 var last=[Int](repeating:0,count:overlap)
 var back=[Int](repeating:0,count:w*overlap)
 for x in 0..<w {
  var next=[Int](repeating:100000000,count:overlap)
  for y in 4..<(overlap-4) {
   var diff=0
   for dy in -1...1 {
    let a=((y+dy)*w+x)*4
    for channel in 0...2 {
     diff+=abs(Int(bottom.pixels[a+channel])-Int(top.pixels[a+channel+(h-overlap)*w*4]))
    }
   }
   for prev in (y-2)...(y+2) {
    let score=last[prev]+diff+abs(y-prev)*43
    if score<next[y]{next[y]=score;back[x*overlap+y]=prev}
   }
  }
  last=next
 }
 var best=last.firstIndex(of:last.min()!)!
 var result=[Int](repeating:0,count:w)
 for x in (0..<w).reversed(){result[x]=best;best=back[x*overlap+best]}
 return result
}
let strips=(0...4).map(Strip.init)
let cuts=(1...4).map{boundary(strips[$0-1],strips[$0])}
try ("const cuts="+String(describing:cuts)).write(toFile:"src/cuts.js",atomically:true,encoding:.utf8)
