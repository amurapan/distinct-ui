/* Both faces stay in this browser. The PDF uses millimetres converted to points. */
function fileFromCanvas(canvas,mime='image/png',quality) {
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Canvas bitmap unavailable')),mime,quality));
}
function deliver(blob,filename) {
  const download=document.createElement('a');
  download.href=URL.createObjectURL(blob);
  download.download=filename;
  document.body.append(download);
  download.click();
  download.remove();
  setTimeout(()=>URL.revokeObjectURL(download.href),60000);
}
async function PDFbitmap(canvas) {
  if(typeof CompressionStream==='undefined'){
    const bytes=await fileFromCanvas(canvas,'image/jpeg',0.99);
    return {filter:'DCTDecode',bytes:new Uint8Array(await bytes.arrayBuffer())};
  }
  const {width,height}=canvas;
  const rgba=canvas.getContext('2d').getImageData(0,0,width,height).data;
  const rgb=new Uint8Array(width*height*3);
  for(let i=0,k=0;i<rgba.length;i+=4){
    rgb[k++]=rgba[i];rgb[k++]=rgba[i+1];rgb[k++]=rgba[i+2];
  }
  const stream=new Blob([rgb]).stream().pipeThrough(new CompressionStream('deflate'));
  return {filter:'FlateDecode',bytes:new Uint8Array(await new Response(stream).arrayBuffer())};
}
async function makePDF(front,back) {
  const pages=[front,back];
  const images=await Promise.all(pages.map(PDFbitmap));
  const W=(150*72/25.4).toFixed(5), H=(100*72/25.4).toFixed(5);
  const encoder=new TextEncoder(),bytes=t=>encoder.encode(t);
  const offsets=[0],parts=[];
  let length=0;
  function add(part){
    const p=typeof part==='string'?bytes(part):part;
    length+=p.length;parts.push(p);
  }
  function object(id,desc,content){
    offsets[id]=length;
    add(id+' 0 obj\n<< '+desc);
    if(content){
      add(' /Length '+content.length+' >>\nstream\n');
      add(content);
      add('\nendstream\n');
    }else add(' >>\n');
    add('endobj\n');
  }
  add('%PDF-1.4\n%');add(new Uint8Array([225,229,230,231,10]));
  object(1,'/Type /Catalog /Pages 2 0 R');
  object(2,'/Type /Pages /Count 2 /Kids [3 0 R 6 0 R]');
  pages.forEach((canvas,index)=>{
    const page=index*3+3;
    object(page,'/Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /XObject << /Art '+(page+2)+' 0 R >> >> /Contents '+(page+1)+' 0 R');
    object(page+1,'',bytes('q\n'+W+' 0 0 '+H+' 0 0 cm\n/Art Do\nQ'));
    object(page+2,'/Type /XObject /Subtype /Image /Width '+canvas.width+' /Height '+canvas.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /'+images[index].filter,images[index].bytes);
  });
  const index=length;
  add('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  for(const off of offsets.slice(1))add(String(off).padStart(10,'0')+' 00000 n \n');
  add('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+index+'\n%%EOF\n');
  return new Blob(parts,{type:'application/pdf'});
}

function backDesign(target,front,primary,accent,message,name){
  const c=target.getContext('2d');
  const english=window.sdvigEnglish===true;
  const pen='#282b35',sheet='#fffdf3';
  const font=(size,weight=520,face='Onest')=>weight+' '+size+'px "'+face+' Variable",sans-serif';
  function line(x1,y1,x2,y2,color,width=2){
    c.beginPath();c.strokeStyle=color;c.lineWidth=width;c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
  }
  c.save();
  c.fillStyle=sheet;c.fillRect(0,0,1536,1024);
  c.fillStyle=accent;c.font=font(78,850,'Unbounded');
  c.fillText(english?'ALMATY':'Алматы',85,148);
  c.globalCompositeOperation='multiply';c.fillStyle=primary;c.fillText(english?'ALMATY':'Алматы',80,143);
  c.globalCompositeOperation='source-over';
  line(836,201,836,868,'#929186',2);
  c.strokeStyle=pen;c.lineWidth=2;c.strokeRect(1194,60,276,208);
  c.setLineDash([4,6]);c.strokeRect(1203,69,258,190);c.setLineDash([]);
  c.drawImage(front,1216,81,232,154.67);
  c.fillStyle=pen;c.font=font(14,590,'Unbounded');c.fillText('ALMATY',1215,256);
  c.fillText('KZ',1416,256);
  c.save();c.translate(1126,241);c.rotate(-.19);
  const seal='#363a39';
  c.globalAlpha=.83;c.strokeStyle=seal;c.fillStyle=seal;c.lineWidth=4;
  for(const r of [136,125,87]){
    c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke();
  }
  c.textAlign='center';c.textBaseline='middle';c.font=font(26,610);
  const text=english?'ALMATY  ✳  ALMATY  ✳  ALMATY  ✳  ALMATY  ✳  ':'АЛМАТЫ  ✳  ALMATY  ✳  АЛМАТЫ  ✳  ALMATY  ✳  ';
  [...text].forEach((ch,i)=>{c.save();c.rotate(2*Math.PI*i/[...text].length);c.fillText(ch,0,-106);c.restore()});
  c.font=font(26,700);c.fillText(new Date().toLocaleDateString('ru-RU'),0,0);
  for(const y of [-27,27]){
    line(-80,y,80,y,seal,3);
  }
  for(let i=0;i<3;i++){
    c.beginPath();c.moveTo(135,16+i*18);
    c.bezierCurveTo(200,-10+i*18,237,50+i*18,308,17+i*18);c.stroke();
  }
  c.restore();
  c.font=font(25,475);c.fillStyle='#53534e';c.fillText(english?'TO':'Кому',919,490);
  for(const y of [590,696,802])line(920,y,1454,y,'#86867d',2);
  c.fillStyle=pen;
  function linesFor(str,maxWidth){
    const lines=[];
    for(const paragraph of str.replace(/\r/g,'').split('\n')){
      let line='';
      for(const token of paragraph.split(/(\s+)/u)){
        if(line&&c.measureText(line+token).width>maxWidth){lines.push(line.trimEnd());line=''}
        if(!line&&!token.trim())continue;
        for(const ch of token){
          if(line&&c.measureText(line+ch).width>maxWidth){lines.push(line);line=''}
          line+=ch;
        }
      }
      lines.push(line.trimEnd());
    }
    return lines;
  }
  function write(str,x,y,width,height,big){
    let size=big,lines;
    do{c.font=font(size,510,'Caveat');lines=linesFor(str,width);if(lines.length*size*1.16<=height)break;size-=1}while(size>14);
    const lead=Math.min(size*1.16,height/lines.length);
    lines.forEach((t,i)=>c.fillText(t,x,y+size*.88+lead*i,width));
  }
  write(name.trim(),923,503,522,80,68);
  write(message.trim(),82,228,685,620,70);
  c.font=font(22,540);c.fillStyle='#575650';
  c.fillText(english?'“Above the rooftops”    /    ALMATY':'«Выше крыш»    /    Алматы',80,949);
  c.fillStyle=primary;c.font=font(33,800,'Unbounded');c.textAlign='right';c.fillText(english?'SDVIG':'сдвиг',1450,953);
  c.restore();
}
