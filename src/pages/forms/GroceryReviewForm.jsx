import React, { useMemo, useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { getMealPlan, upsertOrder, logEvent } from '../../services/dataService'
import { getIngredientsForRecipe } from '../../utils/recipes'
import ProgressStepper from '../../components/ProgressStepper'
import { toast } from 'react-toastify'

function GroceryReviewForm(){
  const { user } = useAuth()
  const plan = getMealPlan(user.id)

  const [form, setForm] = useState({
    delivery:'Pickup', store:'Supermarket', slotDate:'', slotTime:'',
    addressLine1:'', addressLine2:'', city:'', state:'', zip:'',
    payment:'COD', agree:false, notes:''
  })

  const groceries = useMemo(()=>{
    // Expand selected recipes to ingredient list and aggregate quantities
    if(!plan) return []
    const agg = new Map() // key: name|unit -> { name, qty, unit }
    Object.values(plan.plan||{}).forEach(meals=>{
      Object.values(meals).forEach(recipeName=>{
        if(!recipeName) return
        const ingredients = getIngredientsForRecipe(recipeName)
        ingredients.forEach(ing=>{
          const key = `${ing.name}|${ing.unit||''}`
          const prev = agg.get(key)
          if(prev){ prev.qty += ing.qty }
          else { agg.set(key, { name: ing.name, qty: ing.qty, unit: ing.unit||'' }) }
        })
      })
    })
    // return sorted list for stable UI
    return Array.from(agg.values()).sort((a,b)=> a.name.localeCompare(b.name))
  },[plan])


  const placeOrder = ()=>{
    upsertOrder(user.id, { ...form, groceries })
    logEvent(user.id, 'place_order', { count: groceries.length })
    localStorage.setItem('mp_form_grocery_done','true')
    toast.success('Order saved')
  }
  const downloadList = ()=>{
    const lines = groceries.map(g=> `${g.name},${g.qty},${g.unit}`)
    const text = `Item,Qty,Unit\n${lines.join('\n')}`
    const blob = new Blob([text], { type:'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'grocery-list.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  const printList = ()=>{ window.print() }

  return (
    <div className="card">
      <div className="flex"><h3>Grocery List & Delivery</h3><ProgressStepper current={4} total={4} /></div>
      <div className="row">
        <div className="col-12">
          <h4>Derived Grocery List</h4>
          <table className="table"><thead><tr><th>Item</th><th>Qty</th><th>Unit</th></tr></thead><tbody>
            {groceries.length===0
              ? <tr><td colSpan={3}>No items yet. Create a meal plan.</td></tr>
              : groceries.map(g=> <tr key={`${g.name}-${g.unit}`}><td>{g.name}</td><td>{g.qty}</td><td>{g.unit}</td></tr>)}
          </tbody></table>
          <div className="flex">
            <button className="btn-muted" onClick={downloadList}>Download CSV</button>
            <button className="btn-muted" onClick={printList}>Print</button>
          </div>
        </div>
        <div className="col-3"><label>Delivery Option</label><div className="flex">
          {['Pickup','Home Delivery'].map(o=> (
            <label key={o} className="badge"><input type="radio" name="delivery" checked={form.delivery===o} onChange={()=>setForm({...form, delivery:o})} /> {o}</label>
          ))}
        </div></div>
        <div className="col-3"><label>Store</label><select value={form.store} onChange={e=>setForm({...form, store:e.target.value})}><option>Supermarket</option><option>Local Market</option><option>Online</option></select></div>
        <div className="col-3"><label>Date</label><input type="date" value={form.slotDate} onChange={e=>setForm({...form, slotDate:e.target.value})} /></div>
        <div className="col-3"><label>Time</label><input type="time" value={form.slotTime} onChange={e=>setForm({...form, slotTime:e.target.value})} /></div>
        <div className="col-6"><label>Address Line 1</label><input value={form.addressLine1} onChange={e=>setForm({...form, addressLine1:e.target.value})} /></div>
        <div className="col-6"><label>Address Line 2</label><input value={form.addressLine2} onChange={e=>setForm({...form, addressLine2:e.target.value})} /></div>
        <div className="col-4"><label>City</label><input value={form.city} onChange={e=>setForm({...form, city:e.target.value})} /></div>
        <div className="col-4"><label>State</label><input value={form.state} onChange={e=>setForm({...form, state:e.target.value})} /></div>
        <div className="col-4"><label>ZIP</label><input value={form.zip} onChange={e=>setForm({...form, zip:e.target.value})} /></div>
        <div className="col-4"><label>Payment</label><select value={form.payment} onChange={e=>setForm({...form, payment:e.target.value})}><option>COD</option><option>UPI</option><option>Card</option></select></div>
        <div className="col-4"><label>Agree to terms</label><input type="checkbox" checked={form.agree} onChange={e=>setForm({...form, agree:e.target.checked})} /></div>
        <div className="col-12"><label>Notes</label><textarea rows="2" value={form.notes} onChange={e=>setForm({...form, notes:e.target.value})} /></div>
        <div className="col-12"><button disabled={!form.agree} onClick={placeOrder}>Confirm & Save</button></div>
      </div>
    </div>
  )
}

export default GroceryReviewForm
