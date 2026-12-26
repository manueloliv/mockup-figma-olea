import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const icons = {
  chef: <><path d="M6 13a4 4 0 1 1 2.2-7.3 4 4 0 0 1 7.6 0A4 4 0 1 1 18 13v7H6z"/><path d="M6 17h12M10 13v2m4-2v2"/></>,
  search: <><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></>,
  heart: <path d="M20.8 9c0 4.2-8.8 9.5-8.8 9.5S3.2 13.2 3.2 9A4.5 4.5 0 0 1 12 7.4 4.5 4.5 0 0 1 20.8 9Z"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  clock: <><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5l3 2"/></>,
  bars: <path d="M5 19v-4m7 4v-8m7 8V5"/>,
  sparkle: <><path d="M12 2.5 14 9.5 21 12l-7 2.5-2 7-2.5-7L3 12l6.5-2.5zM20 3v4m-2-2h4"/></>,
  grid: <><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></>,
  cup: <><path d="M4 9h13v5a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5zm13 1h2a2 2 0 0 1 0 4h-2M3 22h16M8 6V3m5 3V3"/></>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>,
  moon: <path d="M20.5 14.5A8.9 8.9 0 0 1 9.5 3.5a8.8 8.8 0 1 0 11 11Z"/>,
  leaf: <><path d="M20 4c-1 8-2 14-9 14a5 5 0 0 1-5-5c0-7 7-6 14-9ZM4 20l9-9"/></>,
  cake: <><path d="M4 21h16V11H4zm0-6 4 2 4-2 4 2 4-2M12 11V7m0-5c2 2 2 4 0 4s-2-2 0-4Z"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  people: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2m2-15a3 3 0 0 1 0 6m1 3a4 4 0 0 1 3 4v2"/></>,
} satisfies Record<string, ReactNode>

type IconName = keyof typeof icons
function Icon({ name, size = 20, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{icons[name]}</svg>
}

const categories: { label: string; icon: IconName }[] = [
  { label: 'Todas', icon: 'grid' }, { label: 'Desayunos', icon: 'cup' }, { label: 'Almuerzos', icon: 'sun' }, { label: 'Cenas', icon: 'moon' }, { label: 'Vegetariano', icon: 'leaf' }, { label: 'Postres', icon: 'cake' },
]

type Recipe = { id: string; title: string; description: string; category: string; vegetarian?: boolean; time: number; level: string; ingredients: string[]; steps: string[] }
const featured: Recipe = {
  id: 'burrata', title: 'Burrata con tomates asados', description: 'Tomates dulces, burrata cremosa y un toque de albahaca. Una entrada sencilla que sabe a verano.', category: 'Cenas', vegetarian: true, time: 25, level: 'Fácil',
  ingredients: ['1 burrata (125 g)', '350 g de tomates variados', '2 cucharadas de aceite de oliva', '1 puñado de albahaca fresca', 'Sal y pimienta al gusto'],
  steps: ['Calienta el horno a 220 °C. Corta los tomates más grandes y ponlos todos en una bandeja con aceite, sal y pimienta.', 'Asa los tomates de 15 a 18 minutos, hasta que se ablanden y suelten sus jugos.', 'Sirve los tomates en un plato, abre la burrata por encima y termina con albahaca fresca y el jugo de la bandeja.'],
}
const recipes: Recipe[] = [
  { id: 'salmon', title: 'Bowl de salmón y aguacate', description: 'Salmón dorado, quinoa y vegetales frescos con un toque de limón.', category: 'Almuerzos', time: 30, level: 'Fácil',
    ingredients: ['2 filetes de salmón', '150 g de quinoa', '1 aguacate', '½ pepino', '80 g de edamame', '1 limón', 'Aceite de oliva y sal'],
    steps: ['Enjuaga la quinoa y cuécela siguiendo las indicaciones del paquete. Cocina el edamame y corta el pepino y el aguacate.', 'Sazona el salmón y dóralo en una sartén con aceite hasta que alcance 63 °C en el centro.', 'Reparte la quinoa en dos cuencos. Añade el salmón y los vegetales. Aliña con aceite, limón y sal.'] },
  { id: 'pasta', title: 'Pasta cremosa al limón', description: 'Una pasta sedosa con parmesano, limón fresco y un puñado de albahaca.', category: 'Cenas', vegetarian: true, time: 20, level: 'Fácil',
    ingredients: ['200 g de espaguetis', '1 limón', '100 ml de crema de leche', '50 g de queso duro con cuajo vegetal', '1 puñado de albahaca', 'Sal y pimienta'],
    steps: ['Cuece los espaguetis en agua con sal. Antes de escurrirlos, reserva media taza del agua de cocción.', 'Calienta la crema con la ralladura de limón. Agrega el queso rallado y un chorrito del agua de cocción.', 'Mezcla la salsa con la pasta, ajusta con zumo de limón y termina con albahaca y pimienta.'] },
  { id: 'tacos', title: 'Tacos de pollo al chipotle', description: 'Pollo jugoso con un toque ahumado, cebolla morada y cilantro fresco.', category: 'Almuerzos', time: 35, level: 'Intermedio',
    ingredients: ['300 g de pechuga de pollo', '1 chile chipotle en adobo', '150 g de tomate triturado', '6 tortillas de maíz', '½ cebolla morada', 'Cilantro y lima al gusto'],
    steps: ['Tritura el chipotle con el tomate y calienta la salsa en una sartén.', 'Añade el pollo y cocina tapado a fuego suave hasta que el centro alcance 74 °C. Desmenúzalo y mézclalo con la salsa.', 'Calienta las tortillas y rellénalas con el pollo, cebolla en láminas y cilantro. Sirve con lima.'] },
  { id: 'yogur', title: 'Yogur con granola y frutos rojos', description: 'Un desayuno cremoso, fresco y crujiente que se prepara en minutos.', category: 'Desayunos', vegetarian: true, time: 10, level: 'Fácil',
    ingredients: ['350 g de yogur natural', '70 g de granola', '150 g de frutos rojos', '1 cucharada de miel'],
    steps: ['Lava y seca los frutos rojos. Corta las fresas en láminas.', 'Reparte el yogur en dos boles y añade la fruta y la granola.', 'Termina con un poco de miel y sirve enseguida.'] },
  { id: 'calabaza', title: 'Ensalada tibia de calabaza', description: 'Calabaza asada, garbanzos y hojas verdes con un aliño cítrico.', category: 'Almuerzos', vegetarian: true, time: 40, level: 'Fácil',
    ingredients: ['350 g de calabaza', '200 g de garbanzos cocidos', '80 g de rúcula', '½ limón', '2 cucharadas de aceite de oliva', 'Comino y sal'],
    steps: ['Calienta el horno a 220 °C y corta la calabaza en cubos.', 'Asa la calabaza con el aceite, el comino y la sal durante 25 minutos. Añade los garbanzos los últimos 10 minutos.', 'Mezcla con la rúcula y aliña con limón justo antes de servir.'] },
  { id: 'mousse', title: 'Mousse de chocolate y frambuesas', description: 'Chocolate intenso y frambuesas frescas para cerrar la comida.', category: 'Postres', vegetarian: true, time: 135, level: 'Intermedio',
    ingredients: ['100 g de chocolate negro', '200 ml de nata para montar', '60 g de frambuesas', '1 cucharada de azúcar'],
    steps: ['Funde el chocolate y deja que se temple. Bate la nata fría con el azúcar hasta obtener picos suaves.', 'Incorpora el chocolate a la nata con movimientos envolventes y reparte en dos vasos.', 'Refrigera al menos dos horas y corona con las frambuesas antes de servir.'] },
]

function RecipeImage({ recipe, className = '' }: { recipe: Recipe; className?: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div role="img" aria-label={`Imagen no disponible: ${recipe.title}`} className={`grid place-items-center bg-[#e9dfca] text-olive ${className}`}><Icon name="chef" size={38}/></div> :
    <img src={`/recetas/${recipe.id}.webp`} alt={recipe.title} className={`object-cover ${className}`} onError={() => setFailed(true)}/>
}

function Metadata({ recipe }: { recipe: Recipe }) {
  return <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium"><span className="inline-flex items-center gap-1.5"><Icon name="clock" size={16}/>{recipe.time} min</span><span className="inline-flex items-center gap-1.5"><Icon name="bars" size={16}/>{recipe.level}</span></div>
}

function SaveButton({ recipe, saved, onSave, floating = false }: { recipe: Recipe; saved: boolean; onSave: () => void; floating?: boolean }) {
  return <button type="button" aria-label={`${saved ? 'Quitar de' : 'Añadir a'} favoritos: ${recipe.title}`} aria-pressed={saved} onClick={onSave} className={`grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-paper transition hover:bg-honey ${floating ? 'absolute top-3 right-3 shadow-sm' : 'border border-line'} ${saved ? 'text-[#9a3828]' : 'text-ink'}`}><Icon name="heart" filled={saved}/></button>
}

function RecipeCard({ recipe, saved, onSave, onOpen }: { recipe: Recipe; saved: boolean; onSave: () => void; onOpen: () => void }) {
  return <article className="relative rounded-[20px] border border-line bg-paper transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_#34281412]">
    <button onClick={onOpen} className="group block w-full cursor-pointer rounded-[20px] text-left">
      <RecipeImage recipe={recipe} className="aspect-[1.66] w-full rounded-t-[19px]"/>
      <div className="p-5">
        <span className="rounded-full bg-[#f3edda] px-2.5 py-1 text-xs font-bold tracking-[0.08em] text-[#594720] uppercase">{recipe.category}</span>
        <h3 className="mt-2.5 font-display text-[25px] leading-tight font-semibold group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{recipe.title}</h3>
        <p className="mt-2 mb-4 text-sm leading-relaxed text-muted">{recipe.description}</p>
        <div className="border-t border-line pt-3 text-muted"><Metadata recipe={recipe}/></div>
      </div>
    </button>
    <SaveButton recipe={recipe} saved={saved} onSave={onSave} floating/>
  </article>
}

function RecipeDialog({ recipe, saved, onSave, onClose }: { recipe: Recipe; saved: boolean; onSave: () => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [checked, setChecked] = useState<string[]>([])
  useEffect(() => {
    const node = dialog.current
    node?.showModal()
    return () => node?.close()
  }, [])
  return <dialog ref={dialog} aria-labelledby="recipe-title" onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === event.currentTarget) onClose() }} className="fixed inset-0 m-auto max-h-[90dvh] w-[min(94vw,680px)] overflow-y-auto rounded-[24px] bg-paper text-ink shadow-2xl backdrop:bg-[#171b13]/65">
    <div className="relative">
      <RecipeImage recipe={recipe} className="h-52 w-full sm:h-64"/>
      <button type="button" autoFocus aria-label="Cerrar receta" onClick={onClose} className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-paper"><Icon name="close"/></button>
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-3">
          <div><p className="text-xs font-bold tracking-[0.12em] text-muted uppercase">{recipe.category}</p><h2 id="recipe-title" className="mt-1 font-display text-3xl font-semibold sm:text-4xl">{recipe.title}</h2></div>
          <SaveButton recipe={recipe} saved={saved} onSave={onSave}/>
        </div>
        <p className="mt-3 mb-4 text-muted">{recipe.description}</p>
        <div className="flex flex-wrap gap-4 border-b border-line pb-5 text-muted"><Metadata recipe={recipe}/><span className="inline-flex items-center gap-1.5 text-sm font-medium"><Icon name="people" size={17}/>2 porciones</span></div>
        <h3 className="mt-6 font-display text-2xl font-semibold">Ingredientes</h3>
        <ul className="mt-2">{recipe.ingredients.map(ingredient => <li key={ingredient}><label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm"><input type="checkbox" checked={checked.includes(ingredient)} onChange={() => setChecked(items => items.includes(ingredient) ? items.filter(item => item !== ingredient) : [...items, ingredient])} className="size-5 shrink-0 accent-olive"/><span className={checked.includes(ingredient) ? 'text-muted line-through' : ''}>{ingredient}</span></label></li>)}</ul>
        <h3 className="mt-6 font-display text-2xl font-semibold">Preparación</h3>
        <ol className="mt-4 space-y-4">{recipe.steps.map((step, index) => <li key={step} className="flex items-start gap-3 text-sm leading-relaxed"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-honey font-bold">{index + 1}</span><span>{step}</span></li>)}</ol>
      </div>
    </div>
  </dialog>
}

function normalize(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

export default function App() {
  const [section, setSection] = useState<'explore' | 'saved'>('explore')
  const [category, setCategory] = useState('Todas')
  const [search, setSearch] = useState('')
  const [saved, setSaved] = useState<string[]>([])
  const [opened, setOpened] = useState<Recipe | null>(null)
  const searchInput = useRef<HTMLInputElement>(null)
  const term = normalize(search.trim())
  const browsing = section === 'explore' && !term
  const list = (section === 'saved' || term || category !== 'Todas' ? [...recipes, featured] : recipes).filter(recipe =>
    (section !== 'saved' || saved.includes(recipe.id)) &&
    (section === 'saved' || category === 'Todas' || recipe.category === category || (category === 'Vegetariano' && recipe.vegetarian)) &&
    (!term || normalize([recipe.title, recipe.description, recipe.category, ...recipe.ingredients].join(' ')).includes(term)),
  )
  const toggleSave = (id: string) => setSaved(items => items.includes(id) ? items.filter(item => item !== id) : [...items, id])
  const changeView = (view: 'explore' | 'saved') => { setSection(view); setSearch(''); setCategory('Todas'); window.scrollTo(0, 0) }
  const closeRecipe = () => setOpened(null)

  return <div className="min-h-screen bg-cream text-ink">
    <header className="border-b border-line bg-paper">
      <div className="mx-auto grid max-w-[1280px] grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 px-5 py-3 sm:px-8 md:grid-cols-[1fr_minmax(245px,390px)_1fr] md:gap-x-5 md:py-4 lg:px-10">
        <button onClick={() => changeView('explore')} className="flex min-h-11 w-fit cursor-pointer items-center gap-2.5 text-left" aria-label="Mesa, inicio"><span className="grid size-[42px] place-items-center rounded-[13px] bg-honey"><Icon name="chef" size={24}/></span><span className="font-display text-[30px] leading-none font-bold tracking-[-0.055em]">mesa<span className="text-[#956018]">.</span></span></button>
        <form role="search" onSubmit={event => event.preventDefault()} className="relative col-span-2 row-start-2 md:col-span-1 md:row-auto">
          <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-muted"><Icon name="search" size={19}/></span>
          <input ref={searchInput} type="search" aria-label="Buscar recetas o ingredientes" placeholder="Busca recetas o ingredientes..." value={search} onChange={event => { setSearch(event.target.value); setCategory('Todas') }} className="h-11 w-full rounded-full border border-line bg-cream pr-11 pl-10 text-sm placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"/>
          {search && <button type="button" aria-label="Borrar búsqueda" onClick={() => { setSearch(''); searchInput.current?.focus() }} className="absolute top-0 right-0 grid size-11 cursor-pointer place-items-center rounded-full text-muted"><Icon name="close" size={17}/></button>}
        </form>
        <nav aria-label="Principal" className="flex items-center justify-end gap-2 sm:gap-4">
          <button onClick={() => changeView('explore')} aria-current={section === 'explore' ? 'page' : undefined} className={`min-h-11 cursor-pointer rounded-full px-2 text-sm font-bold ${section === 'explore' ? 'text-ink' : 'text-muted hover:text-ink'}`}>Explorar</button>
          <button onClick={() => changeView('saved')} aria-current={section === 'saved' ? 'page' : undefined} className={`flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-sm font-bold sm:gap-2 sm:px-4 ${section === 'saved' ? 'border-honey bg-honey' : 'border-line hover:bg-cream'}`}><Icon name="heart" size={18}/>Favoritos{saved.length > 0 && <span className="rounded-full bg-olive px-1.5 text-xs leading-5 text-white">{saved.length}</span>}</button>
        </nav>
      </div>
    </header>
    <main className="mx-auto max-w-[1280px] px-5 pt-6 pb-14 sm:px-8 md:pt-8 lg:px-10">
      {browsing && <section aria-labelledby="featured-title" className="relative isolate flex min-h-[510px] items-end overflow-hidden rounded-[25px] bg-[#242b1c] text-[#fffaf0] sm:min-h-[414px] sm:items-center">
        <div className="absolute inset-0 -z-10 sm:left-[25%]">
          <RecipeImage recipe={featured} className="h-full w-full object-[63%_52%]"/>
        </div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#242b1c_4%,#242b1cf5_24%,#242b1c78_55%,transparent_87%)] sm:bg-[linear-gradient(90deg,#242b1c_18%,#242b1cf7_31%,#242b1c98_47%,#242b1c12_72%,transparent)]"/>
        <div className="w-full px-6 py-8 sm:w-[62%] sm:px-10 sm:py-10 lg:w-[58%] lg:px-13">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#f4ca7229] px-3 py-1.5 text-xs font-bold tracking-[0.13em] text-[#ffda8e] uppercase"><Icon name="sparkle" size={15}/> Receta destacada</span>
          <h1 id="featured-title" className="mt-4 font-display text-[clamp(2.6rem,5.2vw,4.65rem)] leading-[0.99] font-semibold tracking-[-0.047em]">Burrata con<br className="hidden sm:block"/> tomates asados</h1>
          <p className="mt-4 max-w-[360px] text-base leading-relaxed text-[#f1ead9]">{featured.description}</p>
          <div className="mt-5 text-[#f1ead9]"><Metadata recipe={featured}/></div>
          <button onClick={() => setOpened(featured)} className="mt-6 inline-flex min-h-12 cursor-pointer items-center gap-4 rounded-full bg-honey px-5 text-sm font-bold text-ink transition hover:bg-[#ffda8e]">Ver receta <Icon name="arrow" size={18}/></button>
        </div>
      </section>}
      <section aria-labelledby="list-title" className={browsing ? 'mt-10 sm:mt-11' : 'mt-3 sm:mt-5'}>
        <div className="flex flex-wrap items-end justify-between gap-x-5 gap-y-3">
          <div>
            <p className="mb-2 text-xs font-bold tracking-[0.17em] text-[#78511f] uppercase">{section === 'saved' ? 'Tu recetario' : 'El recetario'}</p>
            <h2 id="list-title" className="font-display text-[clamp(2.25rem,4.7vw,3.35rem)] leading-[1.06] font-semibold tracking-[-0.043em]">{section === 'saved' ? 'Tus favoritos' : term ? 'Resultados de búsqueda' : 'Explora las recetas'}</h2>
            <p className="mt-2 text-base text-muted">{section === 'saved' ? 'Las recetas que guardes estarán aquí durante esta sesión.' : term ? `Buscando «${search.trim()}»` : 'Ideas ricas y sencillas para cocinar cualquier día.'}</p>
          </div>
          <p aria-live="polite" className="text-sm font-semibold text-muted sm:pb-0.5">{list.length} {list.length === 1 ? 'receta' : 'recetas'}</p>
        </div>
        {section === 'explore' && <div role="group" aria-label="Filtrar por categoría" className="mt-6 flex flex-wrap gap-2.5">
          {categories.map(item => <button key={item.label} aria-pressed={category === item.label} onClick={() => setCategory(item.label)} className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-3.5 text-sm font-semibold transition sm:px-4 ${category === item.label ? 'border-olive bg-olive text-[#fffbef]' : 'border-line bg-paper text-ink hover:border-olive'}`}><Icon name={item.icon} size={17}/>{item.label}</button>)}
        </div>}
        {list.length ? <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {list.map(recipe => <RecipeCard key={recipe.id} recipe={recipe} saved={saved.includes(recipe.id)} onSave={() => toggleSave(recipe.id)} onOpen={() => setOpened(recipe)}/>)}
        </div> : <div className="mt-6 rounded-[20px] border border-dashed border-line bg-paper px-6 py-12 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#f3edda]"><Icon name={section === 'saved' ? 'heart' : 'search'}/></span>
          <h3 className="mt-4 font-display text-2xl font-semibold">{section === 'saved' && !term ? 'Aún no tienes favoritos' : 'No encontramos recetas'}</h3>
          <p className="mt-2 text-sm text-muted">{section === 'saved' && !term ? 'Pulsa el corazón de una receta para guardarla aquí.' : 'Prueba con otro ingrediente o cambia los filtros.'}</p>
          <button onClick={() => changeView('explore')} className="mt-5 min-h-11 cursor-pointer rounded-full bg-honey px-5 text-sm font-bold">Ver todas las recetas</button>
        </div>}
      </section>
    </main>
    <footer className="border-t border-line bg-paper"><div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-5 py-6 sm:px-8 lg:px-10"><span className="font-display text-2xl font-bold tracking-[-0.055em]">mesa<span className="text-[#956018]">.</span></span><p className="text-sm text-muted">Recetas para disfrutar en casa.</p></div></footer>
    {opened && <RecipeDialog key={opened.id} recipe={opened} saved={saved.includes(opened.id)} onSave={() => toggleSave(opened.id)} onClose={closeRecipe}/>}
  </div>
}
