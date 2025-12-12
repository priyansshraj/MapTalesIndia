import React, { useState } from 'react';
import { api } from '../api';
import toast from 'react-hot-toast';

const CreatePost = ({ location, setView }) => {
    const [title, setTitle] = useState('');
    const [story, setStory] = useState('');
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const uploadImageToCloudinary = async () => {
        if (!image) return null;
        
        const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
        const uploadPreset = "unsigned_preset";

        if (!cloudName) {
            toast.error("Cloudinary cloud name not set.");
            return null;
        }

        const formData = new FormData();
        formData.append('file', image);
        formData.append('upload_preset', uploadPreset);

        try {
            const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
                method: 'POST',
                body: formData,
            });
            const data = await response.json();
            
            if (!response.ok) {
                console.error("Cloudinary error details:", data);
                throw new Error(data.error?.message || 'Image upload failed');
            }

            if (data.secure_url) {
                return data.secure_url;
            } else {
                throw new Error('Image upload failed: No secure_url returned');
            }
        } catch (err) {
            console.error("Cloudinary upload error:", err);
            throw err;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title || !story || !location) {
            toast.error('Please fill all fields and select a location.');
            return;
        }

        setSubmitting(true);
        const toastId = toast.loading('Publishing your story...');

        try {
            let imageUrl = null;
            if (image) {
                toast.loading('Uploading image...', { id: toastId });
                imageUrl = await uploadImageToCloudinary();
            }

            toast.loading('Pinning your story to the map...', { id: toastId });
            
            const postData = {
                title,
                text: story,
                imageUrl,
                location: {
                    type: 'Point',
                    coordinates: [location.lng, location.lat]
                },
                address: location.address,
            };

            await api.post('/stories/post', postData);

            toast.success('Story published successfully!', { id: toastId });
            
            // Reset form and go back to map view
            setTimeout(() => {
                setView('map');
            }, 1000);
            
        } catch (err) {
            console.error(err);
            toast.error(err.message || 'Failed to create post.', { id: toastId });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Share Your Story</h2>
            
            {!location ? (
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
                    <p className="text-yellow-700">
                        ⚠️ No location selected. Please go back to the map and click "Create Post Here" on a marker.
                    </p>
                </div>
            ) : (
                <div className="bg-indigo-50 p-3 rounded mb-6 text-sm text-indigo-800 flex items-center">
                    <span className="mr-2">📍</span>
                    <span>Posting at: <strong>{location.address}</strong></span>
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2">Title *</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="e.g., A magical evening"
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2">Your Story *</label>
                    <textarea
                        value={story}
                        onChange={(e) => setStory(e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 h-32"
                        placeholder="Tell us what happened here..."
                        required
                    />
                </div>

                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2">Add a Photo</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                    />
                    {imagePreview && (
                        <div className="mt-4">
                            <img src={imagePreview} alt="Preview" className="max-h-48 rounded shadow-sm" />
                        </div>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={submitting || !location}
                    className={`w-full py-3 rounded-lg text-white font-bold ${
                        submitting || !location
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-indigo-600 hover:bg-indigo-700'
                    }`}
                >
                    {submitting ? 'Publishing...' : 'Publish Story'}
                </button>
            </form>
        </div>
    );
};

export default CreatePost;
