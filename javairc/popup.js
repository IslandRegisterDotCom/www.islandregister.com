function popupChat() {
win=window.open("popup.html", "WebChat",
"height=500,width=600");
}


function send()
{
if (document.UserInfo.NICKNAME.value == null ||
document.UserInfo.NICKNAME.value == "")
{
window.alert("You need a nickname! Max is 9 characters")
return false
}

var USERNICK = document.UserInfo.NICKNAME.value

win=window.open("","IRC","resizable=yes,height=500,width=600")
win.document.write('<html><head><title>irc.islandregister.com Java IRC Chat</title><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5232628419426823" crossorigin="anonymous"></script></head>')
win.document.write('<body leftmargin=0 rightmargin=0 topmargin=0 bottommargin=0>')
win.document.write('<applet code=IRCApplet.class archive="irc.jar,pixx.jar" width=100% height=100%>')
win.document.write('<param name="CABINETS" value="irc.cab,securedirc.cab,pixx.cab">')
win.document.write('<param name="nick" value="'+USERNICK+'">')
win.document.write('<param name="alternatenick" value="'+USERNICK+'???">')
win.document.write('<param name="host" value="irc.islandregister.com">')
win.document.write('<param name="port" value="6667">')
win.document.write('<param name="gui" value="pixx">')
win.document.write('<param name="name" value="'+USERNICK+'">')
win.document.write('<param name="command1" value="/join #islandregister">')
win.document.write('<param name="authorizedjoinlist" value="none+#islandregister">')
win.document.write('<param name="authorizedleavelist" value="none">')
win.document.write('<param name="pixx:showchanlist" value="false">')
win.document.write('<param name="pixx:showconnect" value="false">')
win.document.write('<param name="pixx:showhelp" value="false">')
win.document.write('<param name="pixx:showabout" value="false">')
win.document.write('<param name="pixx:language" value="english">')
win.document.write('<param name="pixx:helppage" value="help.html">')
win.document.write('<param name="soundquery" value="snd/ding.au">')
win.document.write('<param name="pixx:timestamp" value="true">')
win.document.write('<param name="pixx:highlight" value="true">')
win.document.write('<param name="pixx:highlightnick" value="true">')
win.document.write('<param name="style:smileys" value="true">')
win.document.write('<param name="quitmessage" value="Client Exited">')
win.document.write('<param name="asl" value="false">')
win.document.write('<param name="style:bitmapsmileys" value="true">')
win.document.write('<param name="pixx:nickfield" value="true">')
win.document.write('<param name="pixx:styleselector" value="true">')
win.document.write('<param name="pixx:setfontonstyle" value="true">')
win.document.write('<param name="style:floatingasl" value="false">')
win.document.write('<param name="pixx:showabout" value="false">')
win.document.write('<param name="pixx:showhelp" value="false">')
win.document.write('<param name="pixx:showchannelnickmodeapply" value="false">')
win.document.write('<param name="pixx:showchannelmodeapply" value="false">')
if (document.UserInfo.sound.value == "yes")
{
win.document.write('<param name="soundword1" value="q snd/ding.au">')
win.document.write('<param name="soundword2" value="w snd/ding.au">')
win.document.write('<param name="soundword3" value="e snd/ding.au">')
win.document.write('<param name="soundword4" value="r snd/ding.au">')
win.document.write('<param name="soundword5" value="t snd/ding.au">')
win.document.write('<param name="soundword6" value="y snd/ding.au">')
win.document.write('<param name="soundword7" value="u snd/ding.au">')
win.document.write('<param name="soundword8" value="i snd/ding.au">')
win.document.write('<param name="soundword9" value="o snd/ding.au">')
win.document.write('<param name="soundword10" value=p snd/ding.au">')
win.document.write('<param name="soundword11" value="a snd/ding.au">')
win.document.write('<param name="soundword12" value="s snd/ding.au">')
win.document.write('<param name="soundword13" value="d snd/ding.au">')
win.document.write('<param name="soundword14" value="f snd/ding.au">')
win.document.write('<param name="soundword15" value="g snd/ding.au">')
win.document.write('<param name="soundword16" value="h snd/ding.au">')
win.document.write('<param name="soundword17" value="j snd/ding.au">')
win.document.write('<param name="soundword18" value="k snd/ding.au">')
win.document.write('<param name="soundword19" value="l snd/ding.au">')
win.document.write('<param name="soundword20" value="z snd/ding.au">')
win.document.write('<param name="soundword21" value="x snd/ding.au">')
win.document.write('<param name="soundword22" value="c snd/ding.au">')
win.document.write('<param name="soundword23" value="v snd/ding.au">')
win.document.write('<param name="soundword24" value="b snd/ding.au">')
win.document.write('<param name="soundword25" value="n snd/ding.au">')
win.document.write('<param name="soundword26" value="m snd/ding.au">')
win.document.write('</applet>')
win.document.write('</body>')
win.document.write('</html>')
}
else
{
win.document.write('</applet>')
win.document.write('</body>')
win.document.write('</html>')
}
win.document.close()
return true
}
