import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
q=['2025 Q3','2025 Q4','2026 Q1','2026 Q2','2026 Q3','2026 Q4']
p=[92.6,95.4,86.9,84.6,72.2,68.1]; lo=[88.0,91.4,81.4,78.9,65.5,61.1]; hi=[95.6,97.5,91.0,89.0,78.0,74.3]
fig,ax=plt.subplots(figsize=(6,3.84),dpi=300)
ax.errorbar(range(6),p,yerr=[[a-b for a,b in zip(p,lo)],[b-a for a,b in zip(p,hi)]],fmt='o-',color='#1f4e9c',ecolor='#7a7a7a',capsize=3,lw=1.6,ms=5)
ax.set_xticks(range(6)); ax.set_xticklabels(q); ax.set_ylim(50,100)
ax.set_ylabel('Articles declaring non-use, %'); ax.set_xlabel('Publication quarter')
ax.annotate('92.6',(0,92.6),xytext=(8,-12),textcoords='offset points',fontsize=8)
ax.annotate('68.1',(5,68.1),xytext=(-30,-14),textcoords='offset points',fontsize=8)
ax.grid(axis='y',color='#e5e5e5'); [ax.spines[s].set_visible(False) for s in ('top','right')]
fig.tight_layout(); fig.savefig('figure.png'); fig.savefig('Figure 1.tif', dpi=600, pil_kwargs={'compression':'tiff_lzw'})
