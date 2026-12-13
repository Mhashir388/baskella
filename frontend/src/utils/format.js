export const rs=n=>"Rs. "+n.toLocaleString("en-US"),day=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.toISOString().slice(0,10)};
