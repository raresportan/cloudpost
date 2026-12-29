// Fixed points on the 724 by 2172 painting, ordered from dock to spire.
const atlas=[
 ['Landing',447,1951],['Gazebo',110,1879],['Depot',312,1860],
 ['Inn',178,1676],['Bakery',427,1643],['Orchard',315,1531],['Viaduct',593,1520],['Meadow',89,1554],
 ['Cottage',102,1430],['Bend',321,1401],['Mill',499,1367],['Roost',627,1402],
 ['School',230,1292],['Cherry',366,1280],['Chalet',155,1231],['Arbour',411,1183],
 ['Lodge',611,1144],['Bridge',245,1139],['Market',111,1064],['Rotunda',290,1040],
 ['Arcade',496,1021],['Guildhall',574,932],['Tailor',451,944],['Square',205,959],
 ['West End',67,829],['Gate',307,851],['Manor',525,815],['Turret',188,754],
 ['Blossom',542,723],['Garden',348,697],['Pavilion',469,636],['Hothouse',592,649],
 ['Steps',223,622],['Lookout',101,615],['Ivy Walk',325,534],['Arch',141,490],
 ['Gallery',453,493],['Dome',545,482],['East End',658,422],['Court',470,378],
 ['Bastion',326,378],['Library',201,324],['Telescope',583,256],['Chapel',408,259],
 ['West Spire',275,186],['Summit',362,107]
]
const places=atlas.map(p=>p[0])
const links=[]
for(let i=0;i<atlas.length;i++)for(let j=i+1;j<atlas.length;j++)links.push([i,j])
if(typeof module!=='undefined')module.exports={atlas,links}
