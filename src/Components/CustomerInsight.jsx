import React, { useState } from "react";
import { FaChevronDown, FaFilter } from "react-icons/fa";
import { MdLeaderboard, MdOutlineTableChart } from "react-icons/md";
import { TbMoneybag } from "react-icons/tb";

const options = ["All Clients", "Active", "In Progress", "Suspended", "Cancelled"];

const clients = [
    {
        status: "Active",
        plan: "Basic Plan",
        users: "420 / 600",
        lastActive: "Just now",
        updates: "24 (Last 7d)",
        alerts: "5 Critical",
        used: 5,
        total: 12,
        icon: <TbMoneybag />,
        bg: "#069475",
        statusBg: "#e1faef",
    },
    {
        status: "In Progress",
        plan: "Basic Plan",
        users: "- / 600",
        lastActive: "-",
        updates: "24 (Last 7d)",
        alerts: "3 Critical",
        used: 0,
        total: 12,
        icon: <TbMoneybag />,
        bg: "#069475",
        statusBg: "#f2f6fa",
    },
    {
        status: "Suspend",
        plan: "Enterprise Plan",
        users: "420 / 600",
        lastActive: "Just now",
        updates: "24 (Last 7d)",
        alerts: "2 Warning",
        used: 5,
        total: 12,
        icon: <TbMoneybag />,
        bg: "#069475",
        statusBg: "#fff7d6",
    },
    {
        status: "Cancelled",
        plan: "Basic Plan",
        users: "420 / 600",
        lastActive: "Just now",
        updates: "24 (Last 7d)",
        alerts: "0",
        used: 5,
        total: 12,
        icon: <TbMoneybag />,
        bg: "#069475",
        statusBg: "#faebed",
    },
];

const StorageBar = ({ used, total }) => {
    const percentage = total > 0 ? Math.round((used / total) * 100) : 0;
    return (
        <div className="mt-2">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Storage Usage</span>
                <span>
                    {used}Gb / {total}Gb
                </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full transition-all duration-300" style={{ width: `${percentage}%` }}></div>
            </div>
        </div>
    );
};

const CustomerInsight = () => {
    const [selected, setSelected] = useState(options[0]);
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-4 mt-3 gap-3">
                <h1 className="text-xl font-bold">Customer Insight</h1>
                <div className="flex flex-wrap justify-start md:justify-end items-center gap-3">
                    <button className="flex items-center gap-1 text-base md:text-lg border border-gray-300 rounded-lg px-3 py-2 hover:bg-blue-100 font-semibold cursor-pointer">
                        <MdLeaderboard /> Boards
                    </button>
                    <button className="flex items-center gap-1 text-base md:text-lg border border-gray-300 rounded-lg px-3 py-2 hover:bg-blue-100 font-semibold cursor-pointer">
                        <MdOutlineTableChart /> Tables
                    </button>
                    <div className="relative inline-block text-left">
                        <button onClick={() => setOpen(!open)} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 text-gray-700 text-sm font-medium">
                            <FaFilter className="text-gray-500" />
                            <span>{selected}</span>
                            <FaChevronDown className="text-gray-500" />
                        </button>

                        {open && (
                            <div className="absolute z-10 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg">
                                {options.map((option) => (
                                    <button
                                        key={option}
                                        onClick={() => {
                                            setSelected(option);
                                            setOpen(false);
                                        }}
                                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${selected === option ? "bg-gray-100 font-semibold" : ""}`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Cards Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4">
                {clients.map((client, index) => (
                    <div key={index} className="bg-white rounded-xl shadow p-4 flex flex-col justify-between">
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <div className="flex items-center gap-2">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-lg text-white text-3xl" style={{ backgroundColor: client.bg }}>
                                        {client.icon}
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-semibold">Company Name</h2>
                                        <p className="text-sm text-gray-500">{client.plan}</p>
                                    </div>
                                </div>
                                <span className="px-2 py-1 text-xs md:text-sm rounded text-gray-600" style={{ backgroundColor: client.statusBg }}>
                                    {client.status}
                                </span>
                            </div>
                            <div className="border-t border-gray-200 my-2"></div>
                            <div className="text-sm text-gray-600 space-y-2">
                                <div className="flex justify-between">
                                    <div>
                                        <strong className="text-xs text-gray-400">Users</strong>
                                        <p className="font-bold text-base md:text-lg">{client.users}</p>
                                    </div>
                                    <div>
                                        <strong className="text-xs text-gray-400">Last Active</strong>
                                        <p className="font-bold text-base md:text-lg">{client.lastActive}</p>
                                    </div>
                                </div>
                                <div className="flex justify-between">
                                    <div>
                                        <strong className="text-xs text-gray-400">Dashboard Updates</strong>
                                        <p className="font-bold text-base md:text-lg">{client.updates}</p>
                                    </div>
                                    <div>
                                        <strong className="text-xs text-gray-400">Alerts</strong>
                                        <p className="font-bold text-base md:text-lg">{client.alerts}</p>
                                    </div>
                                </div>
                            </div>
                            <StorageBar used={client.used} total={client.total} />
                        </div>
                        <button className="mt-4 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition text-sm md:text-base">View Client</button>
                    </div>
                ))}
            </div>
        </>
    );
};

export default CustomerInsight;
