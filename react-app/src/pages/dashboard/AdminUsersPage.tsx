import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Filter, Shield, PowerOff, Power, Trash2, Loader2 } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppStore';
import { fetchUsers, updateUserStatus, deleteUser } from '../../store/slices/adminSlice';

const AdminUsersPage: React.FC = () => {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const dispatch = useAppDispatch();
  const { users, loading, error } = useAppSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleToggleStatus = (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    dispatch(updateUserStatus({ userId: id, status: newStatus }));
  };

  const handleDelete = (id: string) => {
    if (window.confirm(isAr ? 'هل أنت متأكد من حذف هذا المستخدم نهائياً؟ هذا الإجراء لا يمكن التراجع عنه.' : 'Are you sure you want to permanently delete this user? This cannot be undone.')) {
      dispatch(deleteUser(id));
    }
  };

  return (
    <div className={`p-6 md:p-10 max-w-[1600px] mx-auto space-y-8 animate-fade-in ${isAr ? 'text-right' : 'text-left'}`}>
      
      {/* Header */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-6 ${isAr ? 'flex-row-reverse' : ''}`}>
        <div className={isAr ? 'text-right' : ''}>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-none font-display">
            {isAr ? 'إدارة المستخدمين' : 'User Management'}
          </h2>
          <p className="text-slate-500 mt-2 font-bold text-sm">
            {isAr ? 'تحكم كامل في حسابات المرضى والأطباء والصلاحيات' : 'Full control over patient and doctor accounts and permissions'}
          </p>
        </div>
        <button className="px-6 py-3.5 bg-primary text-white font-black rounded-2xl shadow-lg hover:shadow-primary/30 transition-all text-xs uppercase tracking-widest flex items-center gap-2">
          <Shield size={18} /> {isAr ? 'إضافة مستخدم بصلاحيات' : 'Add Privileged User'}
        </button>
      </div>

      {/* Filters Bar */}
      <div className={`flex flex-col md:flex-row gap-4 p-4 bg-white rounded-3xl border border-slate-100 shadow-sm ${isAr ? 'flex-row-reverse' : ''}`}>
        <div className="relative flex-1">
          <Search className={`absolute top-1/2 -translate-y-1/2 text-slate-400 ${isAr ? 'right-4' : 'left-4'}`} size={18} />
          <input 
            type="text" 
            placeholder={isAr ? 'ابحث بالاسم، البريد...' : 'Search by name, email...'} 
            className={`w-full bg-slate-50 border border-transparent focus:border-primary/20 rounded-2xl py-3 ${isAr ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'} text-xs font-bold outline-none transition-all`} 
          />
        </div>
        <button className="px-6 py-3 bg-slate-50 text-slate-600 font-black rounded-2xl border border-slate-100 hover:bg-slate-100 transition-all text-xs flex items-center justify-center gap-2">
          <Filter size={18} /> {isAr ? 'تصفية النتائج' : 'Filter Results'}
        </button>
      </div>

      {/* Users Table */}
      <div className="bg-white border text-center border-slate-100 rounded-[2.5rem] shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className={`w-full ${isAr ? 'text-right' : 'text-left'}`}>
            <thead className="bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{isAr ? 'المستخدم' : 'User'}</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{isAr ? 'الدور' : 'Role'}</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{isAr ? 'الحالة' : 'Status'}</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">{isAr ? 'تاريخ الانضمام' : 'Join Date'}</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">{isAr ? 'إجراءات' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading && (!users || users.length === 0) ? (
                 <tr>
                    <td colSpan={5} className="py-10 text-center"><Loader2 size={32} className="mx-auto animate-spin text-primary"/></td>
                 </tr>
              ) : error ? (
                 <tr>
                    <td colSpan={5} className="py-10 text-center text-red-500 font-black">{typeof error === 'string' ? error : 'حدث خطأ في تحميل البيانات'}</td>
                 </tr>
              ) : (!users || users.length === 0) ? (
                 <tr>
                    <td colSpan={5} className="py-10 text-center text-slate-400 font-black">{isAr ? 'لا يوجد مستخدمون حالياً مسجلين في قاعدة البيانات' : 'No users found in database'}</td>
                 </tr>
              ) : (Array.isArray(users) ? users : []).map((user) => (
                <tr key={user._id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-4">
                    <div className={`flex items-center gap-4 ${isAr ? 'flex-row-reverse' : ''}`}>
                      <div className="w-10 h-10 rounded-xl bg-slate-100 border-2 border-white shadow-sm overflow-hidden shrink-0">
                        <img src={`https://ui-avatars.com/api/?name=${user.name}&background=random`} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className={isAr ? 'text-right' : 'text-left'}>
                        <p className="font-black text-slate-900 group-hover:text-primary transition-colors">{user.name}</p>
                        <p className="text-[10px] font-bold text-slate-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <span className={`inline-flex items-center justify-center px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${
                      user.role === 'admin' ? 'bg-purple-50 text-purple-600' :
                      user.role === 'doctor' ? 'bg-primary/10 text-primary' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-8 py-4">
                    <div className={`flex items-center gap-1.5 ${isAr ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-2 h-2 rounded-full ${user.status === 'active' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <span className="text-[10px] font-black text-slate-600 uppercase">{user.status}</span>
                    </div>
                  </td>
                  <td className="px-8 py-4 text-xs font-bold text-slate-500">
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '--'}
                  </td>
                  <td className="px-8 py-4">
                    <div className={`flex items-center justify-center gap-2 ${isAr ? 'flex-row-reverse' : ''}`}>
                      {user.role !== 'admin' && user._id && (
                        <>
                          <button 
                            onClick={() => handleToggleStatus(user._id!, user.status || 'active')}
                            className={`p-2 rounded-xl border shadow-sm transition-all focus:outline-none ${user.status === 'inactive' ? 'bg-green-50 text-green-500 border-green-100 hover:bg-green-500 hover:text-white' : 'bg-orange-50 text-orange-500 border-orange-100 hover:bg-orange-500 hover:text-white'}`}
                            title={user.status === 'inactive' ? (isAr ? 'تفعيل الحساب' : 'Activate Account') : (isAr ? 'تعطيل الحساب' : 'Suspend Account')}
                          >
                            {user.status === 'inactive' ? <Power size={18} /> : <PowerOff size={18} />}
                          </button>
                          <button 
                            onClick={() => handleDelete(user._id!)}
                            className="p-2 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-xl border border-red-100 shadow-sm transition-all focus:outline-none"
                            title={isAr ? 'حذف نهائي' : 'Permanent Delete'}
                          >
                            <Trash2 size={18} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsersPage;
