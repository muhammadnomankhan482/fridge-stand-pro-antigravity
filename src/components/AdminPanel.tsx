import React, { useState, useEffect } from 'react';
import { ToggleLeft, Trash2, Database, ShieldAlert, CheckCircle, RefreshCw, Key, ChevronRight, UserCheck, Edit2, Save, XCircle, Search } from 'lucide-react';
import type { Language, Order, TrackingStatus } from '../types';

interface AdminPanelProps {
  lang: Language;
  onClose: () => void;
  onTrackIdCreated: (orderId: string) => void;
}

export default function AdminPanel({ lang, onClose, onTrackIdCreated }: AdminPanelProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [filterType, setFilterType] = useState<'all' | 'orders' | 'newsletter'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Active CRM Editor state
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editAddress, setEditAddress] = useState('');
  const [editCity, setEditCity] = useState('');
  const [editProductName, setEditProductName] = useState('');
  const [editVariant, setEditVariant] = useState('');
  const [editQuantity, setEditQuantity] = useState(1);
  const [editTotalPrice, setEditTotalPrice] = useState(0);
  const [editDispatchDate, setEditDispatchDate] = useState('');
  const [editEstDeliveryDate, setEditEstDeliveryDate] = useState('');
  const [editStatus, setEditStatus] = useState<TrackingStatus>('confirmed');
  const [editMessage, setEditMessage] = useState('');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/admin/orders');
      if (response.ok) {
        const data = await response.json();
        setOrders(data);
      } else {
        setErrorMsg('Failed to fetch from admin database.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('No connection to Node database.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusUpdate = async (id: string, nextStatus: TrackingStatus) => {
    setUpdatingId(id);
    setSuccessMsg('');
    try {
      const response = await fetch('/api/admin/orders/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, nextStatus })
      });

      if (response.ok) {
        setSuccessMsg(`Order ${id} updated to ${nextStatus.replace(/_/g, ' ')}! Email notification scheduled if subscriber email present.`);
        fetchOrders();
        setTimeout(() => setSuccessMsg(''), 4000);
      } else {
        setErrorMsg('Failed to update order.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Network error writing update.');
    } finally {
      setUpdatingId(null);
    }
  };

  const startEditing = (order: Order) => {
    setEditingOrder(order);
    setEditName(order.customerName);
    setEditPhone(order.phoneNumber);
    setEditEmail(order.email || '');
    setEditAddress(order.address);
    setEditCity(order.city);
    setEditProductName(order.productName);
    setEditVariant(order.productVariant || 'Standard Blue Anti-Slip Corner Base');
    setEditQuantity(order.quantity);
    setEditTotalPrice(order.totalPrice);
    setEditDispatchDate(order.dispatchDate || '');
    setEditEstDeliveryDate(order.estimatedDeliveryDate || '');
    setEditStatus(order.shippingStatus);
    setEditMessage(order.message || '');
  };

  const handleOrderEditSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOrder) return;

    setLoading(true);
    setSuccessMsg('');
    setErrorMsg('');
    try {
      const response = await fetch('/api/admin/orders/edit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editingOrder.id,
          customerName: editName,
          phoneNumber: editPhone,
          email: editEmail,
          address: editAddress,
          city: editCity,
          productName: editProductName,
          productVariant: editVariant,
          quantity: editQuantity,
          totalPrice: editTotalPrice,
          dispatchDate: editDispatchDate,
          estimatedDeliveryDate: editEstDeliveryDate,
          shippingStatus: editStatus,
          message: editMessage
        })
      });

      if (response.ok) {
        setSuccessMsg(`Order #${editingOrder.id} metrics persisted securely inside database logs.`);
        setEditingOrder(null);
        fetchOrders();
        setTimeout(() => setSuccessMsg(''), 4000);
      } else {
        setErrorMsg('Failed to update order data parameters.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Network error writing changes.');
    } finally {
      setLoading(false);
    }
  };

  const filtered = orders.filter(o => {
    let matchesType = true;
    if (filterType === 'orders') matchesType = o.customerName !== 'Newsletter Subscriber';
    else if (filterType === 'newsletter') matchesType = o.customerName === 'Newsletter Subscriber';

    if (!matchesType) return false;

    if (searchTerm.trim() === '') return true;
    const searchLow = searchTerm.toLowerCase();
    const matchesQuery = 
      o.id.toLowerCase().includes(searchLow) ||
      o.customerName.toLowerCase().includes(searchLow) ||
      o.phoneNumber.includes(searchLow) ||
      (o.email || '').toLowerCase().includes(searchLow) ||
      o.city.toLowerCase().includes(searchLow) ||
      o.productName.toLowerCase().includes(searchLow) ||
      (o.productVariant || '').toLowerCase().includes(searchLow);

    return matchesQuery;
  });

  return (
    <div id="admin-panel-overlay" className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col text-slate-100 overflow-hidden relative">
        
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 flex justify-between items-center border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <div className="bg-amber-500 p-1 rounded text-slate-950 animate-pulse">
              <Key size={16} />
            </div>
            <div>
              <h3 className="font-extrabold text-base tracking-tight font-sans">
                FridgeStand Pro Pakistan — Admin Control Console
              </h3>
              <p className="text-[10px] text-slate-400 font-mono">
                Persistent Database layer: orders-db.json & Express CRM Pipeline
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-3 py-1.5 rounded transition duration-150 cursor-pointer"
          >
            Close Panel [X]
          </button>
        </div>

        {/* Action Bar */}
        <div className="bg-slate-900/50 p-4 border-b border-slate-800 flex flex-col lg:flex-row justify-between items-center gap-3">
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded font-mono text-xs font-bold transition ${filterType === 'all' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
            >
              All Records ({orders.length})
            </button>
            <button
              onClick={() => setFilterType('orders')}
              className={`px-3 py-1.5 rounded font-mono text-xs font-bold transition ${filterType === 'orders' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
            >
              COD Orders ({orders.filter(o => o.customerName !== 'Newsletter Subscriber').length})
            </button>
            <button
              onClick={() => setFilterType('newsletter')}
              className={`px-3 py-1.5 rounded font-mono text-xs font-bold transition ${filterType === 'newsletter' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
            >
              Subscribers ({orders.filter(o => o.customerName === 'Newsletter Subscriber').length})
            </button>
          </div>

          <div className="flex items-center space-x-2 w-full lg:w-auto flex-1 lg:flex-initial max-w-sm">
            <div className="relative w-full">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by Tracker ID, Client Phone, Name..."
                className="w-full bg-slate-950 border border-slate-750 text-slate-100 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-amber-500 font-medium pl-8"
              />
              <Search size={12} className="absolute left-2.5 top-2.5 text-slate-400" />
            </div>

            <button
              onClick={fetchOrders}
              className="p-1.5 rounded bg-slate-800 hover:bg-slate-750 text-slate-200 transition flex-shrink-0"
              title="Refresh DB"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </div>

        {/* Notifications */}
        {successMsg && (
          <div className="bg-emerald-950 border-b border-emerald-800 text-emerald-300 text-xs px-6 py-2 shrink-0">
            ✓ Success: {successMsg}
          </div>
        )}
        {errorMsg && (
          <div className="bg-rose-950 border-b border-rose-800 text-rose-300 text-xs px-6 py-2 shrink-0">
            ✗ Notice: {errorMsg}
          </div>
        )}

        {/* Database List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <Database size={35} className="mx-auto block text-slate-750 mb-3" />
              <p className="text-sm font-sans font-medium">No registrations match your search filter inside database layer.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {filtered.map(order => {
                const isNewsletter = order.customerName === 'Newsletter Subscriber';

                return (
                  <div key={order.id} className="bg-slate-950 rounded-lg p-4 border border-slate-850 hover:border-slate-800 transition">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold text-amber-500 font-mono bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded">{order.id}</span>
                        <span className="text-[10px] text-slate-500 font-mono">| {new Date(order.createdAt).toLocaleString()}</span>
                      </div>
                      
                      {!isNewsletter && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] text-slate-400 uppercase font-bold">Fast Tracker Shift:</span>
                          <select
                            value={order.shippingStatus}
                            onChange={(e) => handleStatusUpdate(order.id, e.target.value as TrackingStatus)}
                            className="bg-slate-900 border border-slate-750 rounded text-xs px-2 py-0.5 text-amber-300 font-medium font-sans focus:outline-none"
                            disabled={updatingId === order.id}
                          >
                            <option value="confirmed">Confirmed</option>
                            <option value="processing">Processing</option>
                            <option value="packed">Packed</option>
                            <option value="shipped">Shipped</option>
                            <option value="out_for_delivery">Out for Delivery</option>
                            <option value="delivered">Delivered</option>
                          </select>
                          
                          <button
                            onClick={() => startEditing(order)}
                            className="text-[10px] bg-sky-900 text-sky-200 border border-sky-800 font-bold px-2 py-0.5 rounded hover:bg-sky-800 transition flex items-center space-x-1 cursor-pointer"
                          >
                            <Edit2 size={10} />
                            <span>Edit CRM</span>
                          </button>

                          <button
                            onClick={() => onTrackIdCreated(order.id)}
                            className="text-[10px] bg-slate-800 border border-slate-700 text-slate-300 font-semibold px-2 py-0.5 rounded hover:bg-slate-700 transition"
                          >
                            Track View
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-300">
                      <div>
                        <span className="text-[10px] text-slate-500 block">Name & Phone</span>
                        <span className="font-extrabold block text-white mt-0.5">{order.customerName}</span>
                        <span className="text-teal-400 mt-0.5 block font-mono">{order.phoneNumber}</span>
                        {!isNewsletter && <span className="text-slate-400 block break-words">{order.email || 'No email supplied'}</span>}
                      </div>

                      <div>
                        {isNewsletter ? (
                          <>
                            <span className="text-[10px] text-slate-500 block">Subscription Context</span>
                            <span className="font-mono text-emerald-400 block mt-0.5">Alert targeted: muhammadnomankhan482@gmail.com</span>
                            <span className="text-slate-400 font-medium block">Piped to console SMTP layer.</span>
                          </>
                        ) : (
                          <>
                            <span className="text-[10px] text-slate-500 block">Selected Stand Type & Variant</span>
                            <span className="font-bold text-white block mt-0.5">{order.productName}</span>
                            {order.productVariant && (
                              <span className="text-[10px] text-teal-400 font-medium block mt-0.5">Variant: {order.productVariant}</span>
                            )}
                            <span className="text-slate-400 block">No. of Units: {order.quantity} units</span>
                            <span className="text-emerald-400 font-mono block mt-0.5">Grand Total: Rs. {order.totalPrice.toLocaleString()} (COD)</span>
                          </>
                        )}
                      </div>

                      <div>
                        {!isNewsletter && (
                          <>
                            <span className="text-[10px] text-slate-500 block">Delivery Targets</span>
                            <span className="font-bold text-rose-400 block mt-0.5">City: {order.city}</span>
                            <span className="text-slate-300 mt-0.5 block leading-relaxed">{order.address}</span>
                            {order.message && <span className="text-[11px] font-medium text-amber-200 mt-1 block italic">"{order.message}"</span>}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-950 px-6 py-3 border-t border-slate-800 flex justify-between items-center text-xs text-slate-500 font-mono">
          <span>Persisted count: {orders.length} events logged</span>
          <span>Click dropdowns or Edit CRM to update values in database storage.</span>
        </div>

        {/* DEDICATED INLINE CRM ORDER DETAILS MODAL OVERLAY */}
        {editingOrder && (
          <div className="absolute inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto text-slate-200">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3 mb-4">
                <div>
                  <h4 className="text-base font-black text-amber-500">Edit CRM Record File</h4>
                  <span className="text-xs font-mono text-slate-400">Reference Tracking ID: {editingOrder.id}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingOrder(null)}
                  className="text-slate-400 hover:text-white"
                >
                  <XCircle size={20} />
                </button>
              </div>

              <form onSubmit={handleOrderEditSave} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-slate-400 font-bold mb-1">Customer Full Name</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-750 rounded p-2.5 text-white text-xs focus:outline-none focus:border-amber-400"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-slate-400 font-bold mb-1">WhatsApp Phone Number</label>
                    <input
                      type="text"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-750 rounded p-2.5 text-white text-xs focus:outline-none focus:border-amber-400"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div>
                    <label className="block text-slate-400 font-bold mb-1">Customer Email Address</label>
                    <input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-750 rounded p-2.5 text-white text-xs focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-slate-400 font-bold mb-1">Target Delivery City</label>
                    <input
                      type="text"
                      value={editCity}
                      onChange={(e) => setEditCity(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-750 rounded p-2.5 text-white text-xs focus:outline-none focus:border-amber-400"
                      required
                    />
                  </div>
                </div>

                {/* Delivery Address */}
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Full Delivery Address</label>
                  <input
                    type="text"
                    value={editAddress}
                    onChange={(e) => setEditAddress(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-750 rounded p-2.5 text-white text-xs focus:outline-none focus:border-amber-400"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Appliance Stand Type */}
                  <div>
                    <label className="block text-slate-400 font-bold mb-1">Product Stand Model Selected</label>
                    <select
                      value={editProductName}
                      onChange={(e) => setEditProductName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-750 rounded p-2 text-white text-xs focus:outline-none focus:border-amber-400"
                    >
                      <option value="FridgeStand Pro - Standard Stable Stand">FridgeStand Pro - Standard Stable Stand</option>
                      <option value="FridgeStand Pro - Premium Adjustable Roller Stand">FridgeStand Pro - Premium Adjustable Roller Stand</option>
                      <option value="FridgeStand Pro - Super-Load Heavy Duty Multi-functional Base">FridgeStand Pro - Super-Load Heavy Duty Multi-functional Base</option>
                      <option value="Universal Anti-Vibration Washing Machine & Stand">Universal Anti-Vibration Washing Machine & Stand</option>
                    </select>
                  </div>

                  {/* Design Variant */}
                  <div>
                    <label className="block text-slate-400 font-bold mb-1">Stand Design/Material Variant</label>
                    <input
                      type="text"
                      value={editVariant}
                      onChange={(e) => setEditVariant(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-750 rounded p-2.5 text-white text-xs focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Quantity */}
                  <div>
                    <label className="block text-slate-400 font-bold mb-1">Quantity</label>
                    <input
                      type="number"
                      value={editQuantity}
                      onChange={(e) => setEditQuantity(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-750 rounded p-2.5 text-white text-xs focus:outline-none focus:border-amber-400"
                      min={1}
                      required
                    />
                  </div>

                  {/* Total COD Amount */}
                  <div>
                    <label className="block text-slate-400 font-bold mb-1">Total Price (COD Rs)</label>
                    <input
                      type="number"
                      value={editTotalPrice}
                      onChange={(e) => setEditTotalPrice(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-750 rounded p-2.5 text-white text-xs focus:outline-none focus:border-amber-400"
                      required
                    />
                  </div>

                  {/* Shipping Status Dropdown */}
                  <div>
                    <label className="block text-slate-400 font-bold mb-1">Active Tracker Milestone</label>
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value as TrackingStatus)}
                      className="w-full bg-slate-950 border border-slate-750 rounded p-2 text-white text-xs font-semibold text-amber-300 focus:outline-none focus:border-amber-400"
                    >
                      <option value="confirmed">Confirmed</option>
                      <option value="processing">Processing</option>
                      <option value="packed">Packed</option>
                      <option value="shipped">Shipped</option>
                      <option value="out_for_delivery">Out for Delivery</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Dispatch Date */}
                  <div>
                    <label className="block text-slate-400 font-bold mb-1">Dispatch Date</label>
                    <input
                      type="date"
                      value={editDispatchDate}
                      onChange={(e) => setEditDispatchDate(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-750 rounded p-2.5 text-white text-xs focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  {/* Estimated Delivery Date */}
                  <div>
                    <label className="block text-slate-400 font-bold mb-1">Estimated Delivery Date</label>
                    <input
                      type="date"
                      value={editEstDeliveryDate}
                      onChange={(e) => setEditEstDeliveryDate(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-750 rounded p-2.5 text-white text-xs focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* Additional Notes */}
                <div>
                  <label className="block text-slate-400 font-bold mb-1">Special Order Notes</label>
                  <textarea
                    value={editMessage}
                    onChange={(e) => setEditMessage(e.target.value)}
                    rows={2}
                    className="w-full bg-slate-950 border border-slate-750 rounded p-2 px-3 text-white text-xs focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-4 border-t border-slate-800">
                  <button
                    type="button"
                    onClick={() => setEditingOrder(null)}
                    className="px-4 py-2 bg-slate-800 text-slate-350 hover:bg-slate-750 border border-slate-700 rounded transition font-bold"
                  >
                    Cancel Edit
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded transition font-black flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Save size={14} />
                    <span>Save CRM Record</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
