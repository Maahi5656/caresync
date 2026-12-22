"use client"

// import { useState, useEffect } from "react";
import Link from "next/link";
import { useState } from "react";

import { IUser } from "@/lib/types/users";
import { UserStatus } from "@/lib/types/users";
import { departments } from "@/lib/types/department";
import DoctorInfoModal from "./DoctorInfoModal";


const DoctorInfoTable = ({users}:{users: IUser[]}) => {

    // Search Input State
    const [searchItem, setSearchItem] = useState("");
    
    // Department Filter State
    const [selectedDepartment, setSelectedDepartment] = useState("all");

    // Status Filter State
    const [selectedStatus, setSelectedStatus] = useState("all");

    // Search and filter doctors
    const filteredUsers = users.filter((user)=>{

        // Input Search
        const search = searchItem.toLocaleLowerCase().trim();

        const matchSearch = (user.name).toLocaleLowerCase().includes(search) || (user.email).toLocaleLowerCase().includes(search) || (user.contactNumber.toLocaleString()).toLocaleLowerCase().includes(search); 
    
        // Department condition filter
        const matchDepartment = selectedDepartment === "all" || user.department === selectedDepartment;
        
        // Filter based on status
        const matchStatus = selectedStatus === "all" || user.status === selectedStatus

        // Return all doctors matching all conditions
        return (
            matchSearch && matchDepartment && matchStatus
        )
    });

    const resetFilter = () => {
        setSearchItem("");
        setSelectedDepartment("all");
        setSelectedStatus("all");
    }


    const handleStatus=async(userId:string, status:"approved" | "rejected")=>{
        try{
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/user/operator/${userId}`,{
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({status}),
            });

            if (!response.ok) {
                throw new Error("Failed to update doctor status");
            }

            window.location.reload();

        }catch(error){
            console.error("Status Update Error:", error);
            alert("Failed to update doctor status!");
        }
    }

    return (
        <>
            <section className="bg-white border border-blue-100 rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <div className="shop-list-content p-2">

                        <div className="input-box p-[5px] my-[15px] border border-[#cbadaf] rounded">
                            <div className="input-box-items flex items-center justify-between">
                                <div className="search-box flex">
                                    <input 
                                        className="search-text outline-0 border border-[#cbadaf] text-[13px] p-[5px] min-w-[195px] w-full rounded-[5px_5px_5px_5px]" 
                                        type="text" 
                                        name="searchBox" 
                                        placeholder="Type Your Search Here..."
                                        value={searchItem} 
                                        onChange={(e)=>setSearchItem(e.target.value)}
                                    />
                                    {/* <button className="search-button outline-0 inline-block bg-[#000] px-1.5 flex justify-center items-center rounded-[0_5px_5px_0] border-0">🔎</button> */}
                                </div>
                                <div className="category-filter-boxoutline-0 border border-[#cbadaf] text-[13px] p-[5px] rounded">
                                    <select 
                                        className="text-[13px]" 
                                        name="select" 
                                        id="select"
                                        value={selectedDepartment}
                                        onChange={(e)=>setSelectedDepartment(e.target.value)}
                                    >
                                        <option value="all">All Department</option>
                                        {
                                            departments.map((department)=>(
                                                <option key={department.id} value={department.name}>{department.name}</option>
                                            ))
                                        }
                                    </select>
                                </div>
                                <div className="sorting-filter-boxborder border border-[#cbadaf] text-[13px] p-[5px] rounded">
                                    <select 
                                        className="text-center" 
                                        name="select" 
                                        id="select"
                                        value={selectedStatus}
                                        onChange={(e)=>setSelectedStatus(e.target.value)}
                                    >
                                        <option value="all">-All-</option>
                                        <option value="pending">Pending</option>
                                        <option value="approved">Approved</option>
                                        <option value="rejected">Rejected</option>
                                    </select>
                                </div>
                                {/* Reset Button */}
                                <button onClick={resetFilter} className="w-full md:w-auto px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition">
                                    Reset Filters
                                </button>
                            </div>
                        </div>
                            {/* Results Count */}
                            <div className="mt-3 text-xs text-slate-500">
                                Showing{" "}
                                <span className="font-bold text-blue-600">
                                    {filteredUsers.length}
                                </span>{" "}
                                of{" "}
                                <span className="font-bold">
                                    {users.length}
                                </span>{" "}
                                doctors
                            </div>
                      </div>
                    <table className="w-full text-left">
                        <thead className="bg-blue-50 text-[#102d55] text-xs">
                            <tr>
                                <th className="p-4">#</th>
                                <th className="p-4">Doctor</th>
                                <th className="p-4">Department</th>
                                <th className="p-4">Email</th>
                                <th className="p-4">Phone</th>
                                <th className="p-4">Medical Certificate Link</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-xs text-slate-700">
                            {   
                                filteredUsers.length > 0 ? (
                                    filteredUsers.map((user, index)=>(
                                        <tr key={user._id} className="border-b border-slate-100">
                                            <td className="p-4">{ index+1 }</td>
                                            <td className="p-4 font-bold text-[#102d55]">{ user.name }</td>
                                            <td className="p-4">{ user.department }</td>
                                            <td className="p-4">{ user.email }</td>
                                            <td className="p-4">{ user.contactNumber }</td>
                                            <td className="p-4 text-center">
                                                <Link className="text-[15px] font-semibold text-blue-700 hover:underline" target="_blank" href={`${user.certificate_url}`}>link</Link>
                                            </td>    
                                            <td className="p-4">
                                                <span className={`px-3 py-1 rounded-full font-bold ${
                                                     user.status === "approved"
                                                         ? "bg-emerald-100 text-emerald-700"
                                                         : user.status === "rejected"
                                                         ? "bg-red-100 text-red-700"
                                                         : "bg-amber-100 text-amber-700"
                                                }`}>
                                                    { user.status }
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <DoctorInfoModal user={user} />
                                                <button onClick={()=>handleStatus(user._id as string, "approved")} className="m-1.5 border border-blue-200 text-emerald-600 hover:bg-emerald-50 px-3 py-1.5 rounded-lg font-bold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed" disabled={user.status === "approved" ? true : false}>
                                                  Approve
                                                  {/* px-2.5 py-1 font-semibold text-white bg-emerald-500 rounded-md hover:bg-emerald-600 font-bold */}
                                                </button>

                                                <button onClick={()=>handleStatus(user._id as string, "rejected")} className="m-1.5 border border-blue-200 text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg font-bold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed" disabled={user.status === "rejected" ? true : false}>
                                                  {/* px-2.5 py-1 font-semibold text-red-600 bg-red-50 font-bold border border-red-300 rounded-md hover:bg-red-100 */}
                                                  Reject
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    // No matching doctors
                                    <tr>
                                        <td colSpan={8} className="text-center py-12">
                                            <div className="text-4xl mb-3">
                                                🔍
                                            </div>
                                            <h3 className="text-base font-bold text-slate-700">
                                                No Doctors Found
                                            </h3>
                                        </td>
                                    </tr>
                                )
                            }
                        </tbody>
                    </table>
                </div>
            </section>            
        </>
    );
};

export default DoctorInfoTable;