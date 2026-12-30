# 重新裁剪内嵌字体（平时不用跑，只有下面的字变了才跑）。要先装 fonttools 和 brotli：
#   python3 src/fonts.py NotoSerifSC[wght].ttf ZCOOLQingKeHuangYou-Regular.ttf && python3 src/build.py
# 两个原始字体在 github.com/google/fonts 的 ofl/notoserifsc 和 ofl/zcoolqingkehuangyou，都是 OFL 许可。
import os,sys
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
TITLE='截码对决绝密平局红蓝队获胜'  # 用 --title 的固定文字：首页标题、“绝密”印章、结算标题
DISP=''.join(map(chr,range(32,127)))  # 用 --disp 的文字：数字和 VS
def cut(font,text,name):
    miss=[c for c in text if ord(c) not in font.getBestCmap()]
    if miss: sys.exit('字体里没有：'+''.join(miss))
    o=subset.Options();o.flavor='woff2';o.layout_features=['kern'];o.hinting=False
    s=subset.Subsetter(o);s.populate(text=text);s.subset(font)
    p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'fonts',name)
    subset.save_font(font,p,o);print(name,os.path.getsize(p))
cut(instantiateVariableFont(TTFont(sys.argv[1]),{'wght':900}),TITLE,'title.woff2')
cut(TTFont(sys.argv[2]),DISP,'disp.woff2')
