export default function ChurnAlerts() {
    return (
        <main className="flex-1 overflow-y-auto">
            <div className="px-6 md:px-10 py-8">
                {/* <!-- PageHeading --> */}
                <header className="flex flex-wrap justify-between items-center gap-4 mb-8">
                    <h1 className="text-gray-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Alertas de Churn</h1>
                    <button className="flex items-center justify-center gap-2 min-w-[84px] cursor-pointer rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors">
                        <span className="material-symbols-outlined">download</span>
                        <span className="truncate">Exportar Datos</span>
                    </button>
                </header>
                {/* <!-- Stats --> */}
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    <div className="flex flex-1 flex-col gap-2 rounded-xl p-6 bg-white dark:bg-[#15202B] border border-gray-200 dark:border-gray-700/50">
                        <p className="text-gray-600 dark:text-gray-300 text-base font-medium leading-normal">Clientes en Riesgo</p>
                        <p className="text-gray-900 dark:text-white tracking-tight text-4xl font-bold leading-tight">82</p>
                    </div>
                    <div className="flex flex-1 flex-col gap-2 rounded-xl p-6 bg-white dark:bg-[#15202B] border border-gray-200 dark:border-gray-700/50">
                        <p className="text-gray-600 dark:text-gray-300 text-base font-medium leading-normal">Valor Total en Riesgo</p>
                        <p className="text-gray-900 dark:text-white tracking-tight text-4xl font-bold leading-tight">€125,430</p>
                    </div>
                    <div className="flex flex-1 flex-col gap-2 rounded-xl p-6 bg-white dark:bg-[#15202B] border border-gray-200 dark:border-gray-700/50">
                        <p className="text-gray-600 dark:text-gray-300 text-base font-medium leading-normal">Tasa de Churn Potencial</p>
                        <p className="text-gray-900 dark:text-white tracking-tight text-4xl font-bold leading-tight">12%</p>
                    </div>
                </section>
                {/* <!-- Filter Bar --> */}
                <section className="mb-6 p-4 bg-white dark:bg-[#15202B] rounded-xl border border-gray-200 dark:border-gray-700/50">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                            <input className="w-full pl-10 pr-4 py-2 rounded-lg bg-background-light dark:bg-background-dark border-gray-300 dark:border-gray-700 focus:ring-primary focus:border-primary" placeholder="Buscar cliente..." type="text" />
                        </div>
                        <div>
                            <select className="w-full rounded-lg bg-background-light dark:bg-background-dark border-gray-300 dark:border-gray-700 focus:ring-primary focus:border-primary">
                                <option>Nivel de Riesgo (Todos)</option>
                                <option>Alto</option>
                                <option>Medio</option>
                                <option>Bajo</option>
                            </select>
                        </div>
                        <div>
                            <select className="w-full rounded-lg bg-background-light dark:bg-background-dark border-gray-300 dark:border-gray-700 focus:ring-primary focus:border-primary">
                                <option>Valor en Riesgo (Todos)</option>
                                <option>&gt; €5,000</option>
                                <option>€1,000 - €5,000</option>
                                <option>&lt; €1,000</option>
                            </select>
                        </div>
                        <div>
                            <select className="w-full rounded-lg bg-background-light dark:bg-background-dark border-gray-300 dark:border-gray-700 focus:ring-primary focus:border-primary">
                                <option>Antigüedad (Todos)</option>
                                <option>&gt; 2 años</option>
                                <option>1-2 años</option>
                                <option>&lt; 1 año</option>
                            </select>
                        </div>
                    </div>
                </section>
                {/* <!-- Data Table --> */}
                <section className="bg-white dark:bg-[#15202B] rounded-xl border border-gray-200 dark:border-gray-700/50 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 dark:bg-black/20">
                                <tr>
                                    <th className="p-4 w-12"><input className="rounded border-gray-300 dark:border-gray-600 text-primary focus:ring-primary bg-transparent dark:ring-offset-background-dark" type="checkbox" /></th>
                                    <th className="p-4 text-sm font-semibold text-gray-600 dark:text-gray-300 tracking-wider uppercase">Nombre del Cliente</th>
                                    <th className="p-4 text-sm font-semibold text-gray-600 dark:text-gray-300 tracking-wider uppercase">Nivel de Riesgo</th>
                                    <th className="p-4 text-sm font-semibold text-gray-600 dark:text-gray-300 tracking-wider uppercase">Valor en Riesgo</th>
                                    <th className="p-4 text-sm font-semibold text-gray-600 dark:text-gray-300 tracking-wider uppercase">Antigüedad</th>
                                    <th className="p-4 text-sm font-semibold text-gray-600 dark:text-gray-300 tracking-wider uppercase">Acciones Recomendadas</th>
                                    <th className="p-4 text-sm font-semibold text-gray-600 dark:text-gray-300 tracking-wider uppercase text-right">Acción</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700/50">
                                <tr className="hover:bg-gray-50 dark:hover:bg-white/5">
                                    <td className="p-4"><input className="rounded border-gray-300 dark:border-gray-600 text-primary focus:ring-primary bg-transparent dark:ring-offset-background-dark" type="checkbox" /></td>
                                    <td className="p-4 text-sm font-medium text-gray-900 dark:text-white">Innovatech Solutions</td>
                                    <td className="p-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-risk-high/10 text-risk-high">Alto</span>
                                    </td>
                                    <td className="p-4 text-sm text-gray-700 dark:text-gray-300">€8,250</td>
                                    <td className="p-4 text-sm text-gray-700 dark:text-gray-300">2 años, 3 meses</td>
                                    <td className="p-4 text-sm text-gray-700 dark:text-gray-300">Agendar reunión de seguimiento</td>
                                    <td className="p-4 text-right">
                                        <button className="px-3 py-1.5 text-xs font-bold text-primary border border-primary/50 rounded-md hover:bg-primary/10">Ver Detalles</button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50 dark:hover:bg-white/5">
                                    <td className="p-4"><input className="rounded border-gray-300 dark:border-gray-600 text-primary focus:ring-primary bg-transparent dark:ring-offset-background-dark" type="checkbox" /></td>
                                    <td className="p-4 text-sm font-medium text-gray-900 dark:text-white">Quantum Dynamics</td>
                                    <td className="p-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-risk-medium/10 text-risk-medium">Medio</span>
                                    </td>
                                    <td className="p-4 text-sm text-gray-700 dark:text-gray-300">€4,100</td>
                                    <td className="p-4 text-sm text-gray-700 dark:text-gray-300">1 año, 8 meses</td>
                                    <td className="p-4 text-sm text-gray-700 dark:text-gray-300">Ofrecer descuento de renovación</td>
                                    <td className="p-4 text-right">
                                        <button className="px-3 py-1.5 text-xs font-bold text-primary border border-primary/50 rounded-md hover:bg-primary/10">Ver Detalles</button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50 dark:hover:bg-white/5">
                                    <td className="p-4"><input className="rounded border-gray-300 dark:border-gray-600 text-primary focus:ring-primary bg-transparent dark:ring-offset-background-dark" type="checkbox" /></td>
                                    <td className="p-4 text-sm font-medium text-gray-900 dark:text-white">NextGen Logistics</td>
                                    <td className="p-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-risk-low/20 text-risk-low">Bajo</span>
                                    </td>
                                    <td className="p-4 text-sm text-gray-700 dark:text-gray-300">€950</td>
                                    <td className="p-4 text-sm text-gray-700 dark:text-gray-300">9 meses</td>
                                    <td className="p-4 text-sm text-gray-700 dark:text-gray-300">Contactar para feedback</td>
                                    <td className="p-4 text-right">
                                        <button className="px-3 py-1.5 text-xs font-bold text-primary border border-primary/50 rounded-md hover:bg-primary/10">Ver Detalles</button>
                                    </td>
                                </tr>
                                <tr className="hover:bg-gray-50 dark:hover:bg-white/5">
                                    <td className="p-4"><input className="rounded border-gray-300 dark:border-gray-600 text-primary focus:ring-primary bg-transparent dark:ring-offset-background-dark" type="checkbox" /></td>
                                    <td className="p-4 text-sm font-medium text-gray-900 dark:text-white">Apex Enterprises</td>
                                    <td className="p-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-risk-high/10 text-risk-high">Alto</span>
                                    </td>
                                    <td className="p-4 text-sm text-gray-700 dark:text-gray-300">€12,300</td>
                                    <td className="p-4 text-sm text-gray-700 dark:text-gray-300">3 años, 1 mes</td>
                                    <td className="p-4 text-sm text-gray-700 dark:text-gray-300">Escalar a gestor de cuenta</td>
                                    <td className="p-4 text-right">
                                        <button className="px-3 py-1.5 text-xs font-bold text-primary border border-primary/50 rounded-md hover:bg-primary/10">Ver Detalles</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </main>
    )
}