import {
  SiHtml5, SiCss3, SiJavascript, SiReact, SiPython, SiDjango, SiNodedotjs, SiExpress,
  SiPostgresql, SiMysql, SiSupabase, SiMongodb, SiGit, SiGithub, SiDocker, SiPostman, SiLinux,
  SiBootstrap, SiFlutter, SiDart, SiC, SiCplusplus, SiScikitlearn, SiPandas, SiFirebase, SiOracle, SiSelenium, SiBurpsuite, SiZap, SiWireshark,
} from 'react-icons/si'
import { FaAws, FaJava } from 'react-icons/fa'
import { VscVscode } from 'react-icons/vsc'
import {
  LuLayers, LuServerCog, LuDatabase, LuCloud, LuShieldCheck, LuRadar, LuMail, LuSmartphone,
  LuBug, LuMonitorSmartphone, LuWebhook,
  LuGlobe, LuFlaskConical, LuScanSearch, LuAtom, LuSearch, LuNetwork, LuGlobeLock,
  LuHardDrive, LuLandPlot, LuFileCode, LuActivity, LuFish, LuHeartPulse, LuWallet, LuGraduationCap, LuBitcoin, LuShoppingBag,
} from 'react-icons/lu'

export const iconMap = {
  html: SiHtml5, css: SiCss3, js: SiJavascript, react: SiReact, responsive: LuMonitorSmartphone,
  python: SiPython, django: SiDjango, api: LuWebhook, node: SiNodedotjs, express: SiExpress,
  postgres: SiPostgresql, mysql: SiMysql, supabase: SiSupabase, mongo: SiMongodb,
  aws: FaAws, git: SiGit, github: SiGithub, docker: SiDocker, postman: SiPostman, linux: SiLinux,
  radar: LuRadar, mail: LuMail, mobile: LuSmartphone, bug: LuBug, shield: LuShieldCheck,
  layers: LuLayers, server: LuServerCog, database: LuDatabase, cloud: LuCloud,
  bootstrap: SiBootstrap, flutter: SiFlutter, dart: SiDart, java: FaJava, c: SiC, cpp: SiCplusplus, sklearn: SiScikitlearn, pandas: SiPandas,
  firebase: SiFirebase, oracle: SiOracle, selenium: SiSelenium, vscode: VscVscode, burp: SiBurpsuite, zap: SiZap, wireshark: SiWireshark,
  // no official logo in the icon set, or not a product: a plain symbol
  globe: LuGlobe, test: LuFlaskConical, scan: LuScanSearch, nuclei: LuAtom, search: LuSearch, network: LuNetwork, weblock: LuGlobeLock,
  // projects
  drive: LuHardDrive, turf: LuLandPlot, contract: LuFileCode, activity: LuActivity, fish: LuFish, heart: LuHeartPulse,
  wallet: LuWallet, course: LuGraduationCap, bitcoin: LuBitcoin, bag: LuShoppingBag,
}

export function Icon({ name, ...rest }) {
  const C = iconMap[name] || LuLayers
  return <C aria-hidden="true" focusable="false" {...rest} />
}
