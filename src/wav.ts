// Convert browser recordings to a portable mono PCM WAV before upload.
export async function portableWav(blob:Blob):Promise<Blob>{
 const ctx=new AudioContext();
 try{
 const decoded=await ctx.decodeAudioData(await blob.arrayBuffer());
 if(!decoded.duration||decoded.duration>120)throw Error('Audio must be between 0 and 120 seconds');
 const offline=new OfflineAudioContext(1,Math.ceil(decoded.duration*16000),16000);
 const source=offline.createBufferSource();source.buffer=decoded;source.connect(offline.destination);source.start();
 const pcm=(await offline.startRendering()).getChannelData(0);
 return encodeWav(pcm);
 }finally{await ctx.close()}
}
export function encodeWav(pcm:Float32Array):Blob{
 const buffer=new ArrayBuffer(44+pcm.length*2),v=new DataView(buffer);
 const tag=(offset:number,s:string)=>{for(let i=0;i<s.length;i++)v.setUint8(offset+i,s.charCodeAt(i))};
 tag(0,'RIFF');v.setUint32(4,buffer.byteLength-8,true);tag(8,'WAVE');tag(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,16000,true);v.setUint32(28,32000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);tag(36,'data');v.setUint32(40,pcm.length*2,true);
 for(let i=0;i<pcm.length;i++){const x=Math.max(-1,Math.min(1,pcm[i]));v.setInt16(44+i*2,x<0?x*32768:x*32767,true)}
 return new Blob([buffer],{type:'audio/wav'});
}
