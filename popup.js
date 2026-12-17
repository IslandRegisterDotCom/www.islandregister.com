function connect() {

   if (document.UserInfo.NICKNAME.value == null || document.UserInfo.NICKNAME.value == "")
   {
        window.alert("You must enter your nick name.")
        return false
   }

 var USERNICK = document.UserInfo.NICKNAME.value

 win=window.open("","IRC","resizable=yes,status=yes,scrollbars=yes,height=375,width=575")
 win.document.write('<html><head><title>The Island Register IRC Chat</title><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5232628419426823" crossorigin="anonymous"></script></head>')
 win.document.write('<body bgcolor="#C0C0C0">')

 win.document.write('<applet archive="jirc_nss.zip" code=Chat.class width=525 height=325 MAYSCRIPT>')

 win.document.write('<param name="CABBASE" value="jirc_mss.cab">');
 win.document.write('<param name="ServerPort" value="6667">')
 win.document.write('<param name="ServerName1" value="irc.islandregister.com">')
 win.document.write('<param name="Channel1" value="#islandregister">')
 win.document.write('<param name="AllowURL" value="true">')
 win.document.write('<param name="AllowIdentd" value="true">')
 win.document.write('<param name="ConfigNickOnly" value="true">')
 win.document.write('<param name="WelcomeMessage" value="Welcome to The Island Register IRC Chat!">')
 win.document.write('<param name="RealName" value="https://www.islandregister.com">')
 win.document.write('<param name="NickName" value="'+USERNICK+'">')
 win.document.write('<param name="UserName" value="Island">')
 win.document.write('<param name="isLimitedServers" value="true">')
 win.document.write('<param name="isLimitedChannels" value="true">')
 win.document.write('<param name="MessageCol" value="80">')
 win.document.write('<param name="BackgroundColor" value="100,132,181">')
 win.document.write('<param name="TextColor" value="black">')
 win.document.write('<param name="TextScreenColor" value="white">')
 win.document.write('<param name="ListTextColor" value="blue">')
 win.document.write('<param name="ListScreenColor" value="white">')
 win.document.write('<param name="TitleBackgroundColor" value="black">')
 win.document.write('<param name="TitleForegroundColor" value="white">')
 win.document.write('<param name="TextFontName" value="Helvetica">')
 win.document.write('<param name="TextFontSize" value="12">')
 win.document.write('<param name="DirectStart" value="true"> ')
 win.document.write('<param name="FGColor" value="black">')
 win.document.write('<param name="IgnoreLevel" value="0">')
 win.document.write('<param name="DisplayConfigRealName" value="false">')
 win.document.write('<param name="DisplayConfigServer" value="true">')
 win.document.write('<param name="DisplayConfigChannel" value="true">')
 win.document.write('<param name="DisplayConfigPort" value="false">')
 win.document.write('<param name="DisplayConfigMisc" value="false">')
// win.document.write('<param name="LicenseKey" value="">')
 win.document.write('</applet>')
 win.document.write('</body>')
 win.document.write('</html>')
 win.document.close()

 return true
}
