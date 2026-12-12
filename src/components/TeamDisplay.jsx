// 'use client';
// import { useState, useEffect } from 'react'
// import { supabaseTeams } from '@/lib/supabase'
// import { cn } from "@/lib/utils"

// const TeamCard = ({ team }) => {
//   return (
//     <div
//       className={cn(
//         "relative w-48 h-32 cursor-pointer overflow-hidden rounded-xl border-2 p-2 mx-4",
//         // light styles
//         "border-gray-200 bg-white hover:bg-gray-50 transition-all duration-300",
//         // dark styles
//         "dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
//       )}
//     >
//       <div className="flex flex-col items-center justify-center h-full">
//         {/* Team Image - Rectangle */}
//         <div className="relative mb-2">
//           <img 
//             className="relative w-50 h-50 rounded-md object-cover border-2 border-white shadow-sm"
//             src={team.image_url} 
//             alt={team.name}
//             onError={(e) => {
//               e.target.src = `https://via.placeholder.com/64x48/3B82F6/FFFFFF?text=${team.name.charAt(0)}`
//             }}
//           />
//         </div>
        
//         {/* Team Name Only */}
//         <div className="text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-center">
//           {team.name}
//         </div>
//       </div>
//     </div>
//   )
// }

// // Custom Marquee Component
// const Marquee = ({ children, reverse = false, className = "" }) => {
//   return (
//     <div className={cn("relative flex overflow-hidden", className)}>
//       <div className={cn(
//         "flex animate-marquee whitespace-nowrap",
//         reverse ? "animate-marquee-reverse" : "animate-marquee"
//       )}>
//         {children}
//         {children} {/* Duplicate for seamless loop */}
//       </div>
//     </div>
//   )
// }

// const TeamDisplay = () => {
//   const [teams, setTeams] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState('')

//   useEffect(() => {
//     fetchTeams()
//   }, [])

//   const fetchTeams = async () => {
//     try {
//       const { data, error } = await supabaseTeams
//         .from('teams')
//         .select('*')
//         .order('created_at', { ascending: false })

//       if (error) throw error
//       setTeams(data || [])
//     } catch (error) {
//       console.error('Error fetching teams:', error)
//       setError('Failed to load teams')
//     } finally {
//       setLoading(false)
//     }
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
//           <p className="text-gray-600 dark:text-gray-300">Loading teams...</p>
//         </div>
//       </div>
//     )
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900 flex items-center justify-center">
//         <div className="text-center">
//           <div className="text-red-600 text-xl mb-4">⚠️</div>
//           <div className="text-red-600 dark:text-red-400 text-lg mb-4">{error}</div>
//           <button 
//             onClick={fetchTeams}
//             className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     )
//   }

//   if (teams.length === 0) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900 flex items-center justify-center">
//         <div className="text-center">
//           <div className="text-gray-500 dark:text-gray-400 text-lg mb-4">🏢</div>
//           <div className="text-gray-500 dark:text-gray-400 text-xl">No teams found yet.</div>
//           <p className="text-gray-400 dark:text-gray-500 mt-2">Teams will appear here once they're added.</p>
//         </div>
//       </div>
//     )
//   }

//   // Split teams into multiple rows for the marquee
//   const chunkSize = Math.ceil(teams.length / 4) // 4 rows
//   const rows = []
//   for (let i = 0; i < 4; i++) {
//     rows.push(teams.slice(i * chunkSize, (i + 1) * chunkSize))
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900 py-12 px-4">
//       {/* Header */}
//       <div className="text-center mb-16">
//         <h1 className="text-4xl sm:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-6">
//           Our Teams
//         </h1>
//         <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
//           Meet the amazing teams that drive innovation and excellence forward.
//         </p>
//       </div>

//       {/* Marquee Container */}
//       <div className="relative w-full max-w-7xl mx-auto space-y-8">
//         {/* Multiple rows with alternating directions */}
//         {rows.map((rowTeams, index) => (
//           <div key={index} className="relative">
//             <Marquee reverse={index % 2 === 1} className="py-2">
//               {rowTeams.map((team) => (
//                 <TeamCard key={team.id} team={team} />
//               ))}
//             </Marquee>
//           </div>
//         ))}

//         {/* Gradient overlays */}
//         <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-gray-50 dark:from-gray-900 to-transparent"></div>
//         <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-gray-50 dark:from-gray-900 to-transparent"></div>
//       </div>

//       {/* Stats Footer */}
//       <div className="text-center mt-16">
//         <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/20 dark:border-gray-700/20 max-w-2xl mx-auto">
//           <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
//             {teams.length}+ Amazing Teams
//           </h2>
//           <p className="text-gray-600 dark:text-gray-300 mb-6">
//             Working together to create extraordinary results and push boundaries.
//           </p>
//           <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg">
//             Join Our Community
//           </button>
//         </div>
//       </div>

//       {/* Add custom CSS for marquee animation */}
//       <style jsx>{`
//         @keyframes marquee {
//           0% { transform: translateX(0%); }
//           100% { transform: translateX(-100%); }
//         }
//         @keyframes marquee-reverse {
//           0% { transform: translateX(-100%); }
//           100% { transform: translateX(0%); }
//         }
//         .animate-marquee {
//           animation: marquee 30s linear infinite;
//         }
//         .animate-marquee-reverse {
//           animation: marquee-reverse 30s linear infinite;
//         }
//       `}</style>
//     </div>
//   )
// }

// export default TeamDisplay