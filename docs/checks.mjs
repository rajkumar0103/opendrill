// Frozen OpenDrill regression cases at 0c79af8. Cases 6 and 7 use rounded
// conversion factors from NIST SP 811 Appendix B.8, with relative tolerance 1e-6.
export const expected=[5200,10.5,207.49088877165616,45.89989266608464,25,6.894757,1198.264,15.542820796981042,8.742836698301836,4.1860702111469195,418.607021114692,233.37222870478413,.3313398501832985,388.88888888888886,4.11264706200567,10.212442181729951,10.5,.8473282442748091,8473.282442748092,4000,1385.6406460551018,288.67513459481285];
export const published=i=>i===5||i===6;
export const check=(i,n)=>Number.isFinite(n)&&Math.abs(n-expected[i])<=(published(i)?1e-6:1e-9)*Math.max(1,Math.abs(expected[i]));
