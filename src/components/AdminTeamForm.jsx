// 'use client'
// import { useState } from 'react'
// import { supabaseTeams } from '@/lib/supabase'

// const AdminTeamForm = () => {
//   const [teamName, setTeamName] = useState('')
//   const [teamImage, setTeamImage] = useState(null)
//   const [uploading, setUploading] = useState(false)
//   const [message, setMessage] = useState({ type: '', text: '' })

//   const handleImageChange = (e) => {
//     const file = e.target.files[0]
//     if (file) {
//       // Validate file type
//       if (!file.type.startsWith('image/')) {
//         setMessage({ type: 'error', text: 'Please select an image file (JPEG, PNG, etc.)' })
//         return
//       }
//       // Validate file size (max 5MB)
//       if (file.size > 5 * 1024 * 1024) {
//         setMessage({ type: 'error', text: 'Image size should be less than 5MB' })
//         return
//       }
//       setTeamImage(file)
//       setMessage({ type: '', text: '' })
//     }
//   }

//   const uploadImage = async (file) => {
//     try {
//       const fileExt = file.name.split('.').pop()
//       const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`
//       const filePath = `team-photos/${fileName}`

//       const { error: uploadError } = await supabaseTeams.storage
//         .from('team-images')
//         .upload(filePath, file)

//       if (uploadError) {
//         throw uploadError
//       }

//       const { data } = supabaseTeams.storage
//         .from('team-images')
//         .getPublicUrl(filePath)

//       return data.publicUrl
//     } catch (error) {
//       console.error('Error uploading image:', error)
//       throw new Error('Failed to upload image')
//     }
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
    
//     if (!teamName.trim()) {
//       setMessage({ type: 'error', text: 'Please enter a team name' })
//       return
//     }

//     if (!teamImage) {
//       setMessage({ type: 'error', text: 'Please select a team image' })
//       return
//     }

//     setUploading(true)
//     setMessage({ type: '', text: '' })

//     try {
//       // Upload image to Supabase Storage using teams connection
//       const imageUrl = await uploadImage(teamImage)

//       // Insert team data into database using teams connection
//       const { error } = await supabaseTeams
//         .from('teams')
//         .insert([
//           { 
//             name: teamName.trim(), 
//             image_url: imageUrl 
//           }
//         ])

//       if (error) throw error

//       setMessage({ 
//         type: 'success', 
//         text: `Team "${teamName}" added successfully!` 
//       })
//       setTeamName('')
//       setTeamImage(null)
//       // Reset file input
//       const fileInput = document.getElementById('teamImage')
//       if (fileInput) fileInput.value = ''
//     } catch (error) {
//       console.error('Error adding team:', error)
//       setMessage({ 
//         type: 'error', 
//         text: error.message || 'Error adding team. Please try again.' 
//       })
//     } finally {
//       setUploading(false)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
//         <div className="px-6 py-8">
//           <div className="text-center mb-8">
//             <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
//               <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
//               </svg>
//             </div>
//             <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//               Add New Team
//             </h2>
//             <p className="mt-2 text-gray-600 text-sm sm:text-base">Create a new team entry with name and image</p>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div>
//               <label htmlFor="teamName" className="block text-sm font-medium text-gray-700 mb-2">
//                 Team Name *
//               </label>
//               <input
//                 type="text"
//                 id="teamName"
//                 value={teamName}
//                 onChange={(e) => setTeamName(e.target.value)}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400"
//                 placeholder="Enter team name"
//                 required
//                 disabled={uploading}
//               />
//             </div>

//             <div>
//               <label htmlFor="teamImage" className="block text-sm font-medium text-gray-700 mb-2">
//                 Team Image *
//               </label>
//               <input
//                 type="file"
//                 id="teamImage"
//                 accept="image/*"
//                 onChange={handleImageChange}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
//                 required
//                 disabled={uploading}
//               />
//               <p className="mt-1 text-xs text-gray-500">Supported formats: JPEG, PNG, WebP. Max size: 5MB</p>
//             </div>

//             {teamImage && (
//               <div className="mt-4 p-4 bg-gray-50 rounded-lg">
//                 <p className="text-sm font-medium text-gray-700 mb-2">Image Preview:</p>
//                 <div className="flex justify-center">
//                   <img
//                     src={URL.createObjectURL(teamImage)}
//                     alt="Team preview"
//                     className="w-32 h-32 object-cover rounded-lg shadow-md border"
//                   />
//                 </div>
//               </div>
//             )}

//             <button
//               type="submit"
//               disabled={uploading}
//               className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-semibold flex items-center justify-center"
//             >
//               {uploading ? (
//                 <>
//                   <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                   </svg>
//                   Adding Team...
//                 </>
//               ) : (
//                 'Add Team'
//               )}
//             </button>

//             {message.text && (
//               <div className={`p-4 rounded-lg border ${
//                 message.type === 'error' 
//                   ? 'bg-red-50 text-red-700 border-red-200' 
//                   : 'bg-green-50 text-green-700 border-green-200'
//               }`}>
//                 <div className="flex items-center">
//                   {message.type === 'error' ? (
//                     <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
//                     </svg>
//                   ) : (
//                     <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//                     </svg>
//                   )}
//                   {message.text}
//                 </div>
//               </div>
//             )}
//           </form>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default AdminTeamForm