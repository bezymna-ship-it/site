/* ================================================================
   ALL SITE CONTENT LIVES HERE. Edit this file only; site.js draws the page.
   ----------------------------------------------------------------
   me / links      name, role, email, social links (top bar)
   reel.sources    three encodes of the same showreel (assets/reel-1280.mp4 ...)
   projects        order = order on the page. Fields:
     id, t (title), k (type), y (year), cover, poster, tools, role, client,
     about [..], chapters [{h, p, a, b}], stills [..], dark (ink tiles)
   Media values:
     "assets/name.mp4"   video (plays on hover in the grid, autoplay in cases)
     "assets/name.webp"  image; name-480.webp and name-960.webp are used automatically
     "gen:orbit"         live animation (Generative Studies only)
     anything else       grey placeholder with that text
   tools/make-media.sh makes all sizes from your masters.
   ================================================================ */
window.PORTFOLIO = {
me: { name:"Name Surname", role:"Motion · 3D · Graphic design", mail:"hello@domain.tld" },
links: [["Instagram","https://www.instagram.com/"],["Behance","https://www.behance.net/"],["Telegram","https://t.me/"]],
/* after tools/make-media.sh: src:"assets/reel-1280.mp4" / "assets/reel-1920.mp4" / "assets/reel-2560.mp4", poster:"assets/reel-poster.webp" */
reel: { year:"2026", note:"Best of 2025–2026", poster:"",
  sources:[ {w:1280,src:""}, {w:1920,src:""}, {w:2560,src:""} ] },
projects: [
  {id:"flower",t:"Flower",k:"Personal research, 3D",y:"2025–26",cover:"flower_cover.mp4",
   tools:"ShapeLab VR · Hunyuan3D · Houdini · Cinema 4D · Redshift · Nuke",role:"Direction · 3D · Simulation · Comp",client:"Personal",
   about:["An organic form grown from a VR sketch, from a hand gesture to simulation and the final render.",
          "The project tests one pipeline end to end: VR sketch, neural mesh, procedural finishing in Houdini, SSS material."],
   chapters:[
     {h:"VR sketch",p:"The form starts as a gesture in ShapeLab VR.",a:"G01_vr_sketch.mp4",b:"G02_form_variants.mp4"},
     {h:"Neural mesh",p:"Mesh variants in Hunyuan3D, chosen by silhouette rather than detail.",a:"G03_hunyuan.mp4",b:"G04_vr_materials.mp4"},
     {h:"Houdini",p:"Procedural finishing and simulation, node graph next to the viewport.",a:"G05_houdini.mp4",b:"G07_early_render.mp4"},
     {h:"Materials",p:"Three stages: clay, bone, porcelain. SSS and thin film on the close-ups.",a:"G10_finale_pearl.mp4",b:"G11_finale_glow.mp4"}],
   stills:["still_01.jpg","still_02.jpg","still_03.jpg","G12_point_cloud.mp4"]},
  {id:"studies",t:"Generative Studies",k:"Live motion, code",y:"2026",cover:"gen:montage",dark:true,
   tools:"JavaScript · Canvas 2D",role:"Design · Code · Motion",client:"Personal",
   about:["A set of motion studies drawn by code: a point-cloud flower, interface screens and line fields.",
          "Every frame on this page is rendered live in the browser. Nothing here is a video file, so the pieces never loop the same way twice.",
          "The same rules feed the HUD sheets used as textures in 3D work: one main element, secondary at half brightness, background at a fifth."],
   chapters:[
     {h:"Point cloud",p:"Five thousand points on three layers of petals. The form turns slowly and breathes, the stem is a single dotted line.",a:"gen:flower",b:"gen:flower:2"},
     {h:"Orbit",p:"Ten rings on one polar grid. Neighbouring rings turn in opposite directions at different speeds, so the screen never repeats in a short loop.",a:"gen:orbit",b:"gen:macro"},
     {h:"Scan",p:"A radar sweep with targets that light up when the beam passes and fade over four seconds.",a:"gen:scan",b:"gen:macro:2"},
     {h:"Signal",p:"Three traces share one time base. The main trace is solid, the others are dotted at lower brightness.",a:"gen:signal",b:"gen:spectrum"},
     {h:"Ground",p:"A perspective grid gives a flat screen a horizon. Markers travel along it at constant speed and report their distance.",a:"gen:ground",b:"gen:ground:2"},
     {h:"Line field",p:"Thirty lines bent by slow sine waves. Every third line is brighter, which reads as depth.",a:"gen:waves",b:"gen:columns"}],
   stills:["gen:orbit:4","gen:spectrum:3","gen:scan:2","gen:signal:5"]},
  {id:"hud",t:"AI_OS HUD",k:"Interface loops, 3D",y:"2026",cover:"hud_cover.mp4",tools:"Cinema 4D · Redshift"},
  {id:"flower-banners",t:"Flower Banners",k:"Social, animation",y:"2026",cover:"flower_banners_cover.mp4",tools:"After Effects"},
  {id:"banners",t:"Investment Portal Banners",k:"Client, web banners",y:"2026",cover:"banners_cover.mp4",tools:"Figma"},
  {id:"weavegma",t:"Weavegma",k:"Own tool",y:"2026",cover:"weavegma_cover.mp4",tools:"JS · Canvas · WebGL"}
]
};
