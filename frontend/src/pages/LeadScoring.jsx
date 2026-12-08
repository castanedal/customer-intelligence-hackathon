import React, { useEffect, useState } from 'react';
import { API_URL } from '../config';

export default function LeadScoring() {

    const [leads, setLeads] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const leadsResponse = await fetch(`${API_URL}/leads?per_page=10`);
                const leadsData = await leadsResponse.json();
                setLeads(leadsData.leads || []);
            } catch (error) {
                console.error('Error fetching leads:', error);
            }
        };
        fetchData();
    }, []);

    return (
        <main className="flex-1 overflow-y-auto">
            <div className="px-6 md:px-10 py-8">
                <header className="flex flex-wrap justify-between items-center gap-4 mb-8">
                    <h1 className="text-gray-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Lead Scoring</h1>
                    <div className="flex items-center gap-4">
                        <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-white dark:bg-[#1a242e] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700/50">
                            <span className="material-symbols-outlined text-xl">notifications</span>
                        </button>
                        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" data-alt="User avatar image" style=
                            {{ backgroundColor: '#000' }}
                        // {{background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuDiEKJOhi9CYUOwMdioiBdMwik-_1PbWw-PPsqrfH8JA1a5ugML2Ee2KPw4P0lJ_8ksiv2o2d9m0XV1ly-xs5eQeRlfDGwDgIgv2ShKuU0uv51ccdbOksINrvwgP90yza663RqftOC7PI0jdPmj12vdd1YJhiluvmou0IVERahhn3gVGoSoVB1oOCxf797pvnIinXAIq-cyJR8-kd4YlFxMTun9mnKLlaKsuVfwi17R56c4-wW7vwsCqbEnFRtGPYj1AUQ6d-_9j8A");'}}
                        ></div>
                    </div>
                </header>
                <div className="bg-white dark:bg-[#1a242e] rounded-xl p-4 mb-6 border border-gray-200 dark:border-gray-700/50">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300" for="classNameification">Clasificación</label>
                            <select className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-primary focus:ring-primary dark:bg-gray-700 dark:text-gray-200" id="classNameification">
                                <option>Todos</option>
                                <option>Hot</option>
                                <option>Warm</option>
                                <option>Cold</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300" for="score-range">Rango de Score</label>
                            <select className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-primary focus:ring-primary dark:bg-gray-700 dark:text-gray-200" id="score-range">
                                <option>Todos</option>
                                <option>90-100</option>
                                <option>70-89</option>
                                <option>50-69</option>
                                <option>&lt; 50</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300" for="date-range">Rango de Fecha</label>
                            <input className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-primary focus:ring-primary dark:bg-gray-700 dark:text-gray-200" id="date-range" type="date" />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300" for="source">Fuente del Lead</label>
                            <select className="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-primary focus:ring-primary dark:bg-gray-700 dark:text-gray-200" id="source">
                                <option>Todas</option>
                                <option>Organic Search</option>
                                <option>Paid Social</option>
                                <option>Referral</option>
                                <option>Direct</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="bg-white dark:bg-[#1a242e] rounded-xl border border-gray-200 dark:border-gray-700/50 overflow-hidden">
                    <div className="flex justify-between items-center px-6 pt-5 pb-3">
                        <h2 className="text-gray-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Leads en Tiempo Real</h2>
                        <button className="flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary">
                            <span>Más recientes</span>
                            <span className="material-symbols-outlined text-xl">expand_more</span>
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-700/20">
                                <tr>
                                    <th className="px-6 py-3" scope="col">Clasificación</th>
                                    <th className="px-6 py-3" scope="col">Score</th>
                                    <th className="px-6 py-3" scope="col">Fuente</th>
                                    <th className="px-6 py-3" scope="col">Fecha</th>
                                    <th className="px-6 py-3 text-right" scope="col">Acción Recomendada</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {leads.map((lead) => (
                                    <tr key={lead.lead_id} className="border-b dark:border-gray-700/50">
                                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap"><div className="flex items-center gap-3"><div className="size-2.5 rounded-full bg-green-500"></div><span>{lead.empresa_lead}</span></div></td>

                                    </tr>
                                ))}
                                {/* <tr key={lead.lead_id} className="border-b dark:border-gray-700/50">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap"><div className="flex items-center gap-3"><div className="size-2.5 rounded-full bg-green-500"></div><span>Innovate Corp</span></div></td>
                                    <td className="px-6 py-4"><div className="flex items-center gap-2"><div className="w-24 h-2 rounded-full bg-gray-200 dark:bg-gray-700"><div className="h-2 rounded-full bg-green-500" style={{width: "92%"}}></div></div><span className="font-semibold">92</span></div></td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Referral</td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Hace 5 min</td>
                                    <td className="px-6 py-4 text-right"><button className="bg-primary/20 text-primary font-medium text-xs px-3 py-1.5 rounded-md hover:bg-primary/30">Schedule Call</button></td>
                                </tr>
                                <tr key={lead.lead_id} className="border-b dark:border-gray-700/50">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap"><div className="flex items-center gap-3"><div className="size-2.5 rounded-full bg-green-500"></div><span>Data Dynamics</span></div></td>
                                    <td className="px-6 py-4"><div className="flex items-center gap-2"><div className="w-24 h-2 rounded-full bg-gray-200 dark:bg-gray-700"><div className="h-2 rounded-full bg-green-500" style={{width: "88%"}}></div></div><span className="font-semibold">88</span></div></td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Organic Search</td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Hace 12 min</td>
                                    <td className="px-6 py-4 text-right"><button className="bg-primary/20 text-primary font-medium text-xs px-3 py-1.5 rounded-md hover:bg-primary/30">Schedule Call</button></td>
                                </tr>
                                <tr key={lead.lead_id} className="border-b dark:border-gray-700/50">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap"><div className="flex items-center gap-3"><div className="size-2.5 rounded-full bg-yellow-500"></div><span>Quantum Solutions</span></div></td>
                                    <td className="px-6 py-4"><div className="flex items-center gap-2"><div className="w-24 h-2 rounded-full bg-gray-200 dark:bg-gray-700"><div className="h-2 rounded-full bg-yellow-500" style={{width: "78%"}}></div></div><span className="font-semibold">78</span></div></td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Paid Social</td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Hace 30 min</td>
                                    <td className="px-6 py-4 text-right"><button className="bg-primary/20 text-primary font-medium text-xs px-3 py-1.5 rounded-md hover:bg-primary/30">Email Lead</button></td>
                                </tr>
                                <tr key={lead.lead_id} className="border-b dark:border-gray-700/50">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap"><div className="flex items-center gap-3"><div className="size-2.5 rounded-full bg-yellow-500"></div><span>Stellar Group</span></div></td>
                                    <td className="px-6 py-4"><div className="flex items-center gap-2"><div className="w-24 h-2 rounded-full bg-gray-200 dark:bg-gray-700"><div className="h-2 rounded-full bg-yellow-500" style={{width: "65%"}}></div></div><span className="font-semibold">65</span></div></td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Direct</td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Hace 1 hora</td>
                                    <td className="px-6 py-4 text-right"><button className="bg-primary/20 text-primary font-medium text-xs px-3 py-1.5 rounded-md hover:bg-primary/30">Email Lead</button></td>
                                </tr>
                                <tr key={lead.lead_id} className="border-b dark:border-gray-700/50">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap"><div className="flex items-center gap-3"><div className="size-2.5 rounded-full bg-red-500"></div><span>Apex Industries</span></div></td>
                                    <td className="px-6 py-4"><div className="flex items-center gap-2"><div className="w-24 h-2 rounded-full bg-gray-200 dark:bg-gray-700"><div className="h-2 rounded-full bg-red-500" style={{width: "45%"}}></div></div><span className="font-semibold">45</span></div></td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Organic Search</td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Hace 2 horas</td>
                                    <td className="px-6 py-4 text-right"><button className="bg-primary/20 text-primary font-medium text-xs px-3 py-1.5 rounded-md hover:bg-primary/30">Add to Nurture</button></td>
                                </tr>
                                <tr key={lead.lead_id} className="border-b dark:border-gray-700/50">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap"><div className="flex items-center gap-3"><div className="size-2.5 rounded-full bg-red-500"></div><span>Synergy Systems</span></div></td>
                                    <td className="px-6 py-4"><div className="flex items-center gap-2"><div className="w-24 h-2 rounded-full bg-gray-200 dark:bg-gray-700"><div className="h-2 rounded-full bg-red-500" style={{width: "32%"}}></div></div><span className="font-semibold">32</span></div></td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Referral</td>
                                    <td className="px-6 py-4 text-gray-600 dark:text-gray-400">Hace 4 horas</td>
                                    <td className="px-6 py-4 text-right"><button className="bg-primary/20 text-primary font-medium text-xs px-3 py-1.5 rounded-md hover:bg-primary/30">Add to Nurture</button></td>
                                </tr> */}
                            </tbody>
                        </table>
                    </div>
                    <div className="flex justify-between items-center p-4">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Mostrando 1-6 de 50 leads</span>
                        <div className="flex gap-1">
                            <button className="flex items-center justify-center size-8 rounded-md border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">
                                <span className="material-symbols-outlined text-lg">chevron_left</span>
                            </button>
                            <button className="flex items-center justify-center size-8 rounded-md border border-primary bg-primary/10 text-primary">1</button>
                            <button className="flex items-center justify-center size-8 rounded-md border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">2</button>
                            <button className="flex items-center justify-center size-8 rounded-md border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">3</button>
                            <button className="flex items-center justify-center size-8 rounded-md border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">
                                <span className="material-symbols-outlined text-lg">chevron_right</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}