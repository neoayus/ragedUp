import info from './info.json'
import records from './records.json'
import platforms from './links.json'
export { info }
// A name means public/assets/artist/<name>.webp. Paths and full URLs are used as they are.
export const art = n => /^(\/|https?:)/.test(n) ? n : `/assets/artist/${n}.webp`
export const links = platforms.filter(p => p.url || p.handle)
export const showUpcomingAlbum = true
// Add records in records.json. Only title is required.
export const releases = records
  .filter(r => showUpcomingAlbum || !r.upcoming)
  .map(r => ({ type:'Single', status:'Released', cover:'mark', color:'#191919', tracks:[], ...r,
    slug: r.slug || r.title.toLowerCase().replace(/\W+/g,'-').replace(/^-|-$/g,'') }))
/* visibility: 'public' | 'unlisted' | 'private'. This is a static site: never put private material in this repo. */
export const vault = [] // {id:'RAGE_ARCHIVE_001',title,category,visibility,audio}
export const videos = [] // {title,youtubeId}
export const shows = [
 { title:'Feel This Rage', venue:'Neelansh Restro Pub & Bar', date:'2026-12-26', note:'Free entry', poster:'show' },
 { title:'Live performance', venue:'Playboy' }
]
export const visuals = [['banner','Channel banner'],['gau','Gau Chu Kumaon cover'],['capital','Kumaon Capital'],['dagdu','Dagdu cover'],['face','Face illustration'],['show','Feel This Rage poster'],['thass','Thass cover'],['character','Character'],...(showUpcomingAlbum?[['mr','Mr. Kumaon cover']]:[])]
