export default function Dashboard() {
    return (
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-8">
            {/* <!-- PageHeading --> */}
            <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
              <p className="text-gray-900 dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Dashboard</p>
              <div className="flex items-center gap-4">
                <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-white dark:bg-[#1a242e] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700/50">
                  <span className="material-symbols-outlined text-xl">notifications</span>
                </button>
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" data-alt="User avatar image" style={{backgroundColor: '#000'}}
                // {{backgroundImage: url("https://lh3.googleusercontent.com/aida-public/AB6AXuDiEKJOhi9CYUOwMdioiBdMwik-_1PbWw-PPsqrfH8JA1a5ugML2Ee2KPw4P0lJ_8ksiv2o2d9m0XV1ly-xs5eQeRlfDGwDgIgv2ShKuU0uv51ccdbOksINrvwgP90yza663RqftOC7PI0jdPmj12vdd1YJhiluvmou0IVERahhn3gVGoSoVB1oOCxf797pvnIinXAIq-cyJR8-kd4YlFxMTun9mnKLlaKsuVfwi17R56c4-wW7vwsCqbEnFRtGPYj1AUQ6d-_9j8A")}}
                
                ></div>
              </div>
            </div>
            {/* <!-- Stats --> */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-[#1a242e] border border-gray-200 dark:border-gray-700/50">
                <p className="text-gray-600 dark:text-gray-300 text-base font-medium leading-normal">Total Leads</p>
                <p className="text-gray-900 dark:text-white tracking-light text-3xl font-bold leading-tight">1,482</p>
                <p className="text-green-500 dark:text-green-400 text-sm font-medium leading-normal">+5.2% vs last month</p>
              </div>
              <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-[#1a242e] border border-gray-200 dark:border-gray-700/50">
                <p className="text-gray-600 dark:text-gray-300 text-base font-medium leading-normal">Conversion Rate</p>
                <p className="text-gray-900 dark:text-white tracking-light text-3xl font-bold leading-tight">12.5%</p>
                <p className="text-red-500 dark:text-red-400 text-sm font-medium leading-normal">-1.1% vs last month</p>
              </div>
              <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-[#1a242e] border border-gray-200 dark:border-gray-700/50">
                <p className="text-gray-600 dark:text-gray-300 text-base font-medium leading-normal">New Customers</p>
                <p className="text-gray-900 dark:text-white tracking-light text-3xl font-bold leading-tight">88</p>
                <p className="text-green-500 dark:text-green-400 text-sm font-medium leading-normal">+8.0% vs last month</p>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* <!-- Left Column --> */}
              <div className="lg:col-span-2 flex flex-col gap-8">
                {/* <!-- Real-Time Lead Scoring --> */}
                <div className="bg-white dark:bg-[#1a242e] rounded-xl border border-gray-200 dark:border-gray-700/50 overflow-hidden">
                  <h2 className="text-gray-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] px-6 pb-3 pt-5">Clasificación de Leads en Tiempo Real</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-700/20">
                        <tr>
                          <th className="px-6 py-3" scope="col">Lead Name</th>
                          <th className="px-6 py-3" scope="col">Score</th>
                          <th className="px-6 py-3 text-right" scope="col">Recommended Action</th>
                        </tr>
                      </thead>
                      <tbody className="text-sm">
                        <tr className="border-b dark:border-gray-700/50">
                          <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">Innovate Corp</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2"><div className="w-24 h-2 rounded-full bg-gray-200 dark:bg-gray-700"><div className="h-2 rounded-full bg-green-500" style={{width: "92%"}}></div></div><span className="font-semibold">92</span></div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button className="bg-primary/20 text-primary font-medium text-xs px-3 py-1.5 rounded-md hover:bg-primary/30">Schedule Call</button>
                          </td>
                        </tr>
                        <tr className="border-b dark:border-gray-700/50">
                          <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">Quantum Solutions</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2"><div className="w-24 h-2 rounded-full bg-gray-200 dark:bg-gray-700"><div className="h-2 rounded-full bg-yellow-500" style={{width: "78%"}}></div></div><span className="font-semibold">78</span></div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button className="bg-primary/20 text-primary font-medium text-xs px-3 py-1.5 rounded-md hover:bg-primary/30">Email Lead</button>
                          </td>
                        </tr>
                        <tr className="border-b dark:border-gray-700/50">
                          <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">Apex Industries</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2"><div className="w-24 h-2 rounded-full bg-gray-200 dark:bg-gray-700"><div className="h-2 rounded-full bg-red-500" style={{width: "45%"}}></div></div><span className="font-semibold">45</span></div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button className="bg-primary/20 text-primary font-medium text-xs px-3 py-1.5 rounded-md hover:bg-primary/30">Add to Nurture</button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                {/* <!-- Key Business Metrics --> */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white dark:bg-[#1a242e] rounded-xl p-6 border border-gray-200 dark:border-gray-700/50">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">ROI por Campaña</h3>
                    <div className="space-y-3">
                      <div className="flex items-center"><div className="w-28 text-sm text-gray-600 dark:text-gray-300">Q4 Social Media</div><div className="flex-1 h-3 rounded bg-primary/20"><div className="h-3 rounded bg-primary" style={{width: "85%"}}></div></div></div>
                      <div className="flex items-center"><div className="w-28 text-sm text-gray-600 dark:text-gray-300">Google Ads</div><div className="flex-1 h-3 rounded bg-primary/20"><div className="h-3 rounded bg-primary" style={{width: "72%"}}></div></div></div>
                      <div className="flex items-center"><div className="w-28 text-sm text-gray-600 dark:text-gray-300">Email Blast</div><div className="flex-1 h-3 rounded bg-primary/20"><div className="h-3 rounded bg-primary" style={{width: "45%"}}></div></div></div>
                      <div className="flex items-center"><div className="w-28 text-sm text-gray-600 dark:text-gray-300">Content SEO</div><div className="flex-1 h-3 rounded bg-primary/20"><div className="h-3 rounded bg-primary" style={{width: "92%"}}></div></div></div>
                    </div>
                  </div>
                  <div className="bg-white dark:bg-[#1a242e] rounded-xl p-6 border border-gray-200 dark:border-gray-700/50">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Conversión por Fuente</h3>
                    <div className="flex items-center justify-center">
                      <div className="relative size-40">
                        <svg className="size-full" height="36" viewBox="0 0 36 36" width="36" xmlns="http://www.w3.org/2000/svg">
                          <circle className="stroke-gray-200 dark:stroke-gray-700" cx="18" cy="18" fill="transparent" r="15.91549430918954" strokeWidth="4"></circle>
                          <circle className="stroke-primary" cx="18" cy="18" fill="transparent" r="15.91549430918954" strokeDasharray="45 55" strokeDashoffset="25" strokeLinecap="round" strokeWidth="4"></circle>
                          <circle className="stroke-teal-500" cx="18" cy="18" fill="transparent" r="15.91549430918954" strokeDasharray="30 70" strokeDashoffset="-20" strokeLinecap="round" strokeWidth="4"></circle>
                          <circle className="stroke-yellow-500" cx="18" cy="18" fill="transparent" r="15.91549430918954" strokeDasharray="25 75" strokeDashoffset="-50" strokeLinecap="round" strokeWidth="4"></circle>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-2xl font-bold text-gray-900 dark:text-white">12.5%</span>
                          <span className="text-xs text-gray-500">Total Conv.</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* <!-- Right Column --> */}
              <div className="lg:col-span-1 flex flex-col gap-8">
                {/* <!-- Churn Alerts --> */}
                <div className="bg-white dark:bg-[#1a242e] rounded-xl p-6 border border-gray-200 dark:border-gray-700/50">
                  <h2 className="text-gray-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] mb-4">Alertas de Churn</h2>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 size-2 rounded-full bg-red-500 flex-shrink-0"></div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">Global Tech Inc.</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Value at Risk: $15,200</p>
                        <button className="mt-1 text-xs font-medium text-primary hover:underline">Proactive Outreach</button>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="mt-1 size-2 rounded-full bg-amber-500 flex-shrink-0"></div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">Nexus Enterprises</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Value at Risk: $8,500</p>
                        <button className="mt-1 text-xs font-medium text-primary hover:underline">Offer Discount</button>
                      </div>
                    </div>
                  </div>
                </div>
                {/* <!-- Automated Insights --> */}
                <div className="bg-white dark:bg-[#1a242e] rounded-xl p-6 border border-gray-200 dark:border-gray-700/50">
                  <h2 className="text-gray-900 dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] mb-4">Insights y Recomendaciones</h2>
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="mt-1 text-primary"><span className="material-symbols-outlined">auto_awesome</span></div>
                      <div>
                        <p className="font-semibold text-gray-800 dark:text-gray-200">High Conversion on Weekends</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Users from SEO campaigns convert 30% more on Saturdays.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="mt-1 text-primary"><span className="material-symbols-outlined">trending_up</span></div>
                      <div>
                        <p className="font-semibold text-gray-800 dark:text-gray-200">Feature Adoption Spike</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Usage of 'Reporting' feature is up 50% this month.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
    )
}