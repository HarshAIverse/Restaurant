import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Activity, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Bell, Check, ChefHat, CircleHelp, Clock3, Coffee, LayoutDashboard, Leaf, Menu as MenuIcon, Plus, ShoppingBag, Sparkles, Utensils, Users, X } from 'lucide-react'
import { dishes, imageFor, sampleOrders, sampleWaiterCalls } from './data/menu'

const roles = {
  admin: { label: 'Administrator', title: 'Your café, at a glance.', note: 'Keep the menu fresh and the whole operation humming.', initials: 'AD' },
  manager: { label: 'Shift manager', title: 'The shift is looking good.', note: 'A live view of what’s happening across the café.', initials: 'MG' },
  waiter: { label: 'Floor team', title: 'Here for the little things.', note: 'Table requests and ready plates, all in one place.', initials: 'WT' },
}
const money = amount => `₹${amount.toLocaleString('en-IN')}`
const dishById = Object.fromEntries(dishes.map(dish => [dish.id, dish]))
const orderTotal = order => order.items.reduce((sum, item) => sum + (dishById[item.dishId]?.price || 0) * item.quantity, 0)

function RolePicker() {
  const choices = [
    { id: 'admin', icon: LayoutDashboard, title: 'Admin', text: 'Menu, sales and the bigger picture.' },
    { id: 'manager', icon: Activity, title: 'Manager', text: 'Keep the shift and kitchen in sync.' },
    { id: 'waiter', icon: Bell, title: 'Waiter', text: 'Take care of tables and guest requests.' },
  ]
  return <main className="staff-page role-picker"><Link to="/" className="staff-back"><ArrowLeft size={15}/> Back to Maati</Link><div className="staff-intro"><span className="eyebrow">MAATI CAFÉ · TEAM SPACE</span><h1>Good shifts<br/>start <em>together.</em></h1><p>Pick a dashboard to step into the demo staff workspace.</p></div><div className="role-grid">{choices.map(({ id, icon: Icon, title, text })=><Link className="role-card" to={`/dashboard/${id}`} key={id}><span className="role-icon"><Icon size={21}/></span><span className="role-card-text"><b>{title}</b><small>{text}</small></span><ArrowUpRight className="role-arrow" size={18}/></Link>)}</div><p className="demo-note"><span/> Local sample workspace · changes reset when you reload</p></main>
}

function Metric({ icon: Icon, label, value, change, tone = 'orange' }) {
  return <article className="staff-metric"><div className={`metric-icon ${tone}`}><Icon size={17}/></div><span className="metric-label">{label}</span><b className="metric-value">{value}</b><small className="metric-change"><ArrowUpRight size={12}/>{change}</small></article>
}

function OrderRow({ order, onAdvance, compact = false }) {
  const statusClass = order.status.toLowerCase()
  const items = order.items.map(item => `${item.quantity} × ${dishById[item.dishId]?.name || 'Menu item'}`).join(' · ')
  return <article className={`staff-order ${compact ? 'compact' : ''}`}><div className="order-table-badge">T{order.table}</div><div className="staff-order-main"><div className="staff-order-title"><b>{order.id}</b><span className={`order-status ${statusClass}`}>{order.status}</span></div><p>{items}</p><small><Clock3 size={12}/>{order.time}</small></div><div className="staff-order-side"><b>{money(orderTotal(order))}</b><button onClick={() => onAdvance(order.id)}>{order.status === 'Ready' ? 'Served' : order.status === 'Preparing' ? 'Mark ready' : 'Start prep'} <ArrowRight size={14}/></button></div></article>
}

function StaffDashboard({ role }) {
  const config = roles[role]
  const [orders, setOrders] = useState(sampleOrders)
  const [calls, setCalls] = useState(sampleWaiterCalls)
  const [available, setAvailable] = useState(() => Object.fromEntries(dishes.map(dish => [dish.id, true])))
  const [notice, setNotice] = useState('')
  const ready = orders.filter(order => order.status === 'Ready').length
  const pending = orders.filter(order => order.status !== 'Ready').length
  const todayRevenue = orders.reduce((sum, order) => sum + orderTotal(order), 0) + 18640
  const updateOrder = id => setOrders(current => current.map(order => order.id !== id ? order : ({ ...order, status: order.status === 'Accepted' ? 'Preparing' : order.status === 'Preparing' ? 'Ready' : 'Served' })))
  const activeCalls = calls.filter(call => call.status !== 'Done')
  const ackCall = id => setCalls(current => current.map(call => call.id === id ? { ...call, status: call.status === 'Waiting' ? 'Helping' : 'Done' } : call))
  const menuAvailable = Object.values(available).filter(Boolean).length
  const avgOrder = useMemo(() => Math.round(todayRevenue / 86), [todayRevenue])

  return <main className="staff-page">
    <header className="staff-header"><Link className="staff-brand" to="/"><span className="brand-mark">m.</span><span>maati<span className="brand-dot">.</span><small>TEAM SPACE</small></span></Link><div className="staff-header-actions"><span className="staff-open"><i/> CAFÉ OPEN</span><Link to="/dashboard" className="staff-switch"><Users size={15}/> Switch role</Link><span className="staff-avatar">{config.initials}</span></div></header>
    <div className="staff-content"><div className="staff-welcome"><div><span className="eyebrow">{config.label.toUpperCase()} · TODAY, 12:42 PM</span><h1>{config.title}</h1><p>{config.note}</p></div><div className="shift-chip"><span className="shift-sun">✳</span><span><b>Lunch rush</b><small>Shift in progress</small></span><ChevronIcon/></div></div>
      {role !== 'waiter' && <section className="staff-metrics"><Metric icon={ShoppingBag} label="Orders today" value="86" change="12% from yesterday"/><Metric icon={Activity} label="Revenue today" value={money(todayRevenue)} change="8.4% this week" tone="green"/><Metric icon={Users} label="Tables in service" value={role==='admin'?'12 / 16':'12 / 16'} change="4 tables available" tone="ink"/><Metric icon={Coffee} label="Average order" value={money(avgOrder)} change="Across today’s orders"/></section>}
      {role === 'admin' && <section className="staff-panel menu-admin-panel"><div className="panel-heading"><div><span className="eyebrow">YOUR MENU, YOUR CALL</span><h2>Menu availability</h2></div><span className="panel-count"><span className="green-dot"/>{menuAvailable} of {dishes.length} available</span></div><div className="admin-menu-list">{dishes.map(dish=><div className="admin-menu-row" key={dish.id}><img src={imageFor(dish.image,120)} alt=""/><span className={`food-mark ${dish.veg?'veg':'nonveg'}`}><i/></span><div className="admin-menu-name"><b>{dish.name}</b><small>{dish.category}</small></div><strong>{money(dish.price)}</strong><button className={`availability-toggle ${available[dish.id]?'is-on':''}`} onClick={()=>setAvailable(current=>({...current,[dish.id]:!current[dish.id]}))}><span/>{available[dish.id]?'Available':'Paused'}</button></div>)}</div></section>}
      {role === 'manager' && <div className="staff-columns"><section className="staff-panel manager-orders"><div className="panel-heading"><div><span className="eyebrow">LIVE FROM THE FLOOR</span><h2>Orders in motion</h2></div><span className="live-pill"><i/> LIVE</span></div><div className="staff-order-list">{orders.filter(order=>order.status!=='Served').map(order=><OrderRow key={order.id} order={order} onAdvance={updateOrder}/>)}</div></section><aside className="staff-panel shift-panel"><span className="eyebrow">SHIFT PULSE</span><h2>All in a good rhythm.</h2><div className="shift-meter"><div><b>{pending}</b><small>Orders in kitchen</small></div><div><b>{ready}</b><small>Ready to serve</small></div></div><div className="shift-message"><span>✳</span><p><b>Kitchen is on track</b><small>Average prep time is 14 minutes.</small></p></div><Link to="/dashboard/waiter" className="panel-link">See the floor team view <ArrowRight size={15}/></Link></aside></div>}
      {role === 'waiter' && <div className="staff-columns waiter-columns"><section className="staff-panel calls-panel"><div className="panel-heading"><div><span className="eyebrow">GUESTS NEED A HAND</span><h2>Table requests</h2></div><span className="panel-count">{activeCalls.length} open</span></div>{activeCalls.length ? <div className="request-list">{activeCalls.map(call=><article className={`request-row ${call.status.toLowerCase()}`} key={call.id}><div className="request-table">T{call.table}</div><div className="request-copy"><b>{call.request}</b><small><Clock3 size={12}/>{call.time} · {call.status}</small></div><button onClick={()=>ackCall(call.id)}>{call.status==='Waiting'?'On my way':'Done'} <ArrowRight size={14}/></button></article>)}</div> : <div className="staff-empty"><span><Check size={19}/></span><b>All caught up.</b><small>New guest requests will show here.</small></div>}</section><section className="staff-panel ready-panel"><div className="panel-heading"><div><span className="eyebrow">FROM THE PASS</span><h2>Ready to run</h2></div><span className="panel-count"><span className="orange-dot"/>{ready} plates</span></div><div className="staff-order-list">{orders.filter(order=>order.status==='Ready').map(order=><OrderRow key={order.id} order={order} onAdvance={updateOrder} compact/>)}{ready===0&&<div className="staff-empty"><span><ChefHat size={19}/></span><b>Nothing ready just yet.</b><small>We’ll let you know when the kitchen calls.</small></div>}</div></section></div>}
      {role !== 'admin' && <section className="staff-panel all-orders-panel"><div className="panel-heading"><div><span className="eyebrow">{role==='manager'?'THE WHOLE SHIFT':'IN THE KITCHEN'}</span><h2>{role==='manager'?'Recent orders':'Orders to keep an eye on'}</h2></div><span className="panel-count">{orders.length} orders</span></div><div className="staff-order-list">{orders.map(order=><OrderRow key={order.id} order={order} onAdvance={updateOrder}/>)}</div></section>}
      <footer className="staff-footer"><span>MAATI CAFÉ · TEAM SPACE</span><span>Good food is a team effort.</span><Link to="/">Back to café <ArrowUpRight size={13}/></Link></footer>
    </div>
    {notice&&<div className="staff-toast"><Check size={15}/>{notice}<button onClick={()=>setNotice('')} aria-label="Dismiss"><X size={14}/></button></div>}
  </main>
}

function ChevronIcon(){return <span className="chevron-down">⌄</span>}

export default function Dashboard({ role }) {
  return role && roles[role] ? <StaffDashboard key={role} role={role}/> : <RolePicker/>
}
