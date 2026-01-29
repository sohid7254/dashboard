import React from "react";
import { FaSmileBeam, FaUsers } from "react-icons/fa";
import { FaArrowRightLong, FaArrowTrendUp, FaUserXmark } from "react-icons/fa6";
import { LuChartNoAxesCombined } from "react-icons/lu";
import { TbMoneybag } from "react-icons/tb";

const Statistics = () => {
    return (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4">
            {/* Card Template */}
            {[
                {
                    title: "Total Sales",
                    value: "$2150K",
                    growth: "+5%",
                    subtitle: "$80K+ Sales growth",
                    icon: <TbMoneybag />,
                    bg: "#069475",
                },
                {
                    title: "Monthly Recurring Revenue",
                    value: "850",
                    growth: "+2%",
                    subtitle: "150 New user joined",
                    icon: <LuChartNoAxesCombined />,
                    bg: "#756cf5",
                },
                {
                    title: "Client Retention Rate",
                    value: "92.2%",
                    growth: "+1.1%",
                    subtitle: "5 new clients joined",
                    icon: <FaUsers />,
                    bg: "#3b79ff",
                },
                {
                    title: "Client Churn Rate",
                    value: "7.8%",
                    growth: null,
                    subtitle: "50 Clients Left",
                    icon: <FaUserXmark />,
                    bg: "#d94352",
                },
                {
                    title: "Net Promoter Score",
                    value: "75",
                    growth: "+5%",
                    subtitle: "25 score growth",
                    icon: <FaSmileBeam />,
                    bg: "#069475",
                },
            ].map((card, index) => (
                <div key={index} className="border border-red-100 rounded-xl bg-[#ebfff2] flex flex-col justify-between">
                    <div className="p-4 bg-white rounded-xl">
                        <div className="flex items-center gap-3">
                            <div className="w-12 rounded-lg p-2 text-white text-3xl" style={{ backgroundColor: card.bg }}>
                                {card.icon}
                            </div>
                            <h2 className="text-xl font-semibold">{card.title}</h2>
                        </div>
                        <div className="flex items-center justify-between mt-6">
                            <h3 className="text-4xl font-semibold">{card.value}</h3>
                            {card.growth && (
                                <div className="flex items-center gap-2 p-4 badge bg-[#ebfff2] text-xl text-green-400">
                                    <h2>{card.growth}</h2>
                                    <FaArrowTrendUp />
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="flex items-center justify-between p-3">
                        <h2 className="text-gray-500 font-semibold">{card.subtitle}</h2>
                        <button className="btn-ghost flex items-center justify-center gap-2 text-blue-500 font-semibold cursor-pointer">
                            View Report <FaArrowRightLong />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Statistics;
