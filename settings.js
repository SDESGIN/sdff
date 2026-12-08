export const defaults={name:'',micDevice:'',cameraDevice:'',outputDevice:'',echo:true,noise:true,agc:true,gain:100,quality:'1080p30',cameraQuality:'720',shareAudio:true,ptt:false,volume:100};
export const presets={'720p30':{width:1280,height:720,fps:30,bitrate:2500000},'1080p30':{width:1920,height:1080,fps:30,bitrate:5000000},'1080p60':{width:1920,height:1080,fps:60,bitrate:9000000},'1440p60':{width:2560,height:1440,fps:60,bitrate:14000000}};
export function loadSettings(){try{return {...defaults,...JSON.parse(localStorage.getItem('lima-v3-settings')||'{}')}}catch{return {...defaults}}}
export function saveSettings(s){try{localStorage.setItem('lima-v3-settings',JSON.stringify(s))}catch{}}
export function audioConstraints(s){return {echoCancellation:!!s.echo,noiseSuppression:!!s.noise,autoGainControl:!!s.agc,channelCount:{ideal:1},sampleRate:{ideal:48000},...(s.micDevice?{deviceId:{exact:s.micDevice}}:{})}}
export function videoConstraints(s,kind){const p=presets[s.quality]||presets['1080p30'];return kind==='screen'?{width:{ideal:p.width},height:{ideal:p.height},frameRate:{ideal:p.fps,max:p.fps}}:{width:{ideal:s.cameraQuality==='1080'?1920:1280},height:{ideal:s.cameraQuality==='1080'?1080:720},frameRate:{ideal:30,max:30},...(s.cameraDevice?{deviceId:{exact:s.cameraDevice}}:{})}}
export function clamp(n,min,max){return Math.min(max,Math.max(min,Number(n)||0))}
