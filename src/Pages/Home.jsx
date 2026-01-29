import React from "react";
import { MdPowerSettingsNew } from "react-icons/md";
import { HiDownload } from "react-icons/hi";
import { IoIosNotificationsOutline } from "react-icons/io";
import { GoShieldCheck } from "react-icons/go";
import { VscDebugDisconnect } from "react-icons/vsc";
import { FaRegCalendarAlt, FaRegMoneyBillAlt } from "react-icons/fa";
import { CiSettings, CiWavePulse1 } from "react-icons/ci";
import { IoAnalyticsOutline, IoHelpCircleOutline, IoHomeOutline, IoPeopleOutline } from "react-icons/io5";
import { RiPieChartLine } from "react-icons/ri";
import logo from "../assets/Images/Logo.png";
import profile from "../assets/Images/_Avatar profile photo.png";
import Statistics from "../Components/Statistics";
import CustomerInsight from "../Components/CustomerInsight";

const Home = () => {
    return (
        <div className="flex flex-col md:flex-row h-screen">
            {/* Sidebar */}
            <aside className="w-full md:w-60 flex flex-col border-r border-gray-200 bg-gray-100">
                <img src={logo} alt="Logo" className="w-32 md:w-40 mt-5 px-4" />
                <nav className="flex-1 p-4">
                    <p className="text-[12px] font-semibold text-gray-400">Main Menu</p>
                    <ul className="space-y-1">
                        <li>
                            <a href="#" className="rounded flex items-center gap-2 hover:bg-blue-100 font-semibold p-2">
                                <RiPieChartLine className="text-xl" /> Overview
                            </a>
                        </li>
                        <li>
                            <a href="#" className="p-2 rounded flex items-center gap-2 hover:bg-blue-100 font-semibold">
                                <IoPeopleOutline className="text-xl" /> Clients
                            </a>
                        </li>
                        <li>
                            <a href="#" className="p-2 rounded flex items-center gap-2 hover:bg-blue-100 font-semibold">
                                <IoAnalyticsOutline className="text-xl" /> Analytics
                            </a>
                        </li>
                        <li>
                            <a href="#" className="flex items-center gap-2 hover:bg-blue-100 font-semibold p-2 rounded">
                                <CiWavePulse1 className="text-xl" /> System Health
                            </a>
                        </li>
                        <li>
                            <a href="#" className="flex items-center gap-2 hover:bg-blue-100 font-semibold p-2 rounded">
                                <FaRegMoneyBillAlt className="text-xl" /> Billing & Plans
                            </a>
                        </li>
                        <div className="border my-3 border-gray-300"></div>
                        <p className="text-[12px] font-semibold text-gray-400">Support</p>
                        <li>
                            <a href="#" className="flex items-center gap-2 hover:bg-blue-100 font-semibold p-2 rounded">
                                <VscDebugDisconnect className="text-xl" /> Api & Integration
                            </a>
                        </li>
                        <li>
                            <a href="#" className="flex items-center gap-2 hover:bg-blue-100 font-semibold p-2 rounded">
                                <GoShieldCheck className="text-xl" /> Security
                            </a>
                        </li>
                        <li>
                            <a href="#" className="flex items-center gap-2 hover:bg-blue-100 font-semibold p-2 rounded">
                                <IoHelpCircleOutline className="text-xl" /> Help
                            </a>
                        </li>
                        <li>
                            <a href="#" className="flex items-center gap-2 hover:bg-blue-100 font-semibold p-2 rounded">
                                <CiSettings className="text-xl" /> Settings
                            </a>
                        </li>
                        <li>
                            <div className="flex items-center justify-between bg-white shadow rounded px-4 py-2 mt-6">
                                <div className="flex items-center">
                                    <img src={profile} alt="Profile" className="w-8 h-8 md:w-10 md:h-10 rounded-full" />
                                    <div>
                                        <div className="text-sm text-gray-500 px-2">Admin</div>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <button className="text-gray-500 hover:text-gray-700">▼</button>
                                    <button className="text-red-600 hover:text-red-800">
                                        <MdPowerSettingsNew size={20} />
                                    </button>
                                </div>
                            </div>
                        </li>
                    </ul>
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Top Navbar */}
                <header className="w-full bg-white shadow p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                    <div>
                        <h1 className="text-lg md:text-xl font-semibold">Good Morning, Lawal</h1>
                        <p className="text-gray-400 text-sm">This is dashboard overview of your Theta analyzers</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <label className="flex items-center border rounded px-2 py-1 gap-2">
                            <svg className="h-4 opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
                                    <circle cx="11" cy="11" r="8"></circle>
                                    <path d="m21 21-4.3-4.3"></path>
                                </g>
                            </svg>
                            <input type="search" className="grow text-sm" placeholder="Search" />
                        </label>
                        <button className="btn btn-sm">
                            <IoIosNotificationsOutline className="text-lg" />
                        </button>
                        <div className="flex items-center space-x-2">
                            <FaRegCalendarAlt className="text-gray-600" />
                            <select id="dateRange" name="dateRange" className="border border-gray-300 rounded px-2 py-1 text-sm text-gray-700" defaultValue="last1week">
                                <option value="today">Today</option>
                                <option value="yesterday">Yesterday</option>
                                <option value="last1week">Last 1 Week</option>
                                <option value="last1month">Last 1 Month</option>
                                <option value="custom">Custom Range</option>
                            </select>
                        </div>
                        <button className="btn btn-sm bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-1">
                            <HiDownload /> Export
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-4 md:p-6 overflow-y-auto">
                    <p className="flex items-center gap-1 text-sm font-bold mb-4">
                        <IoHomeOutline /> Home
                    </p>
                    <Statistics />
                    <CustomerInsight />
                </main>
            </div>
        </div>
    );
};

export default Home;
