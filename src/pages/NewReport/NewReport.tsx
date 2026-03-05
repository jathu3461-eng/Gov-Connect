import { ArrowLeft, MessageSquare, Landmark, Users, MapPin, ChevronDown, Upload, Image, Video, X, Camera } from 'lucide-react';
import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './NewReport.css';

import { ReportController } from '../../controllers/ReportController';
import { CATEGORIES, DEPARTMENTS } from '../../data/constants';

export default function NewReport() {
    const navigate = useNavigate();
    const [category, setCategory] = useState<string>('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [location, setLocation] = useState('');
    const [errors, setErrors] = useState<{ category?: string; title?: string; description?: string }>({});
    const [mediaFiles, setMediaFiles] = useState<{ file: File; preview: string; type: 'image' | 'video' }[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        const newFiles = files
            .filter(f => f.type.startsWith('image/') || f.type.startsWith('video/'))
            .slice(0, 5 - mediaFiles.length)
            .map(file => ({
                file,
                preview: URL.createObjectURL(file),
                type: (file.type.startsWith('image/') ? 'image' : 'video') as 'image' | 'video',
            }));
        setMediaFiles(prev => [...prev, ...newFiles]);
        e.target.value = '';
    };

    const removeMedia = (index: number) => {
        setMediaFiles(prev => {
            URL.revokeObjectURL(prev[index].preview);
            return prev.filter((_, i) => i !== index);
        });
    };

    const handleSubmit = () => {
        const newErrors: { category?: string; title?: string; description?: string } = {};

        if (!category) newErrors.category = 'Please select a category.';
        if (title.trim().length < 10)
            newErrors.title = `Title must be at least 10 characters (currently ${title.trim().length}).`;
        if (description.trim().length < 30)
            newErrors.description = `Description must be at least 30 characters (currently ${description.trim().length}).`;

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            // All valid — create report object
            const newReport = {
                id: `GC-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`,
                title,
                description,
                category,
                location: location || 'Unknown',
                status: 'Under Review',
                urgency: 'Medium',
                assignee: 'Pending Assignment',
                routedTo: 'Auto-Routing...',
                progress: 10,
                date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                isAnon: false
            };

            // Save using controller
            if (ReportController.saveReport(newReport)) {
                navigate('/my-reports');
            }
        }
    };

    return (
        <div className="new-report-page">
            <header className="page-header bg-navy text-white">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ArrowLeft size={24} />
                </button>
                <div className="page-title">
                    <span>GovConnect SL Complaints</span>
                </div>
                <button className="chat-btn">
                    <MessageSquare size={24} />
                </button>
            </header>

            <main className="form-content">
                <h2 className="title-large">File a Report</h2>

                <div className="form-group">
                    <label>Category *</label>
                    <div className="category-cards">
                        {CATEGORIES.map(cat => (
                            <div
                                key={cat.name}
                                className={`select-card ${category === cat.name ? 'selected' : ''}`}
                                onClick={() => { setCategory(cat.name); setErrors(e => ({ ...e, category: undefined })); }}
                            >
                                <div className="icon bg-card-icon">
                                    {cat.icon === 'Landmark' ? <Landmark size={20} className="text-light" /> : <Users size={20} className="text-light" />}
                                </div>
                                <div className="card-text">
                                    <h4>{cat.name}</h4>
                                    <p>{cat.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    {errors.category && <p className="field-error">{errors.category}</p>}
                </div>

                <div className="form-group">
                    <label>Department (Optional)</label>
                    <div className="input-wrapper select-wrapper">
                        <select className="form-input">
                            <option value="">Auto-detect based on description</option>
                            {DEPARTMENTS.map(dept => (
                                <option key={dept.value} value={dept.value}>{dept.label}</option>
                            ))}
                        </select>
                        <ChevronDown size={20} className="select-icon text-muted" />
                    </div>
                </div>

                <div className="form-group">
                    <label>Title *</label>
                    <input
                        className={`form-input ${errors.title ? 'input-error' : ''}`}
                        type="text"
                        placeholder="Brief title describing the issue"
                        value={title}
                        maxLength={150}
                        onChange={e => { setTitle(e.target.value); if (e.target.value.trim().length >= 10) setErrors(er => ({ ...er, title: undefined })); }}
                    />
                    <div className="char-count-row">
                        {errors.title && <p className="field-error">{errors.title}</p>}
                        <span className={`char-count ${title.length > 130 ? 'char-warn' : ''}`}>{title.length}/150</span>
                    </div>
                </div>

                <div className="form-group">
                    <label>Description *</label>
                    <textarea
                        className={`form-input form-textarea ${errors.description ? 'input-error' : ''}`}
                        placeholder="Provide a detailed description of the issue, including what happened, when, and who was involved..."
                        value={description}
                        maxLength={2000}
                        onChange={e => { setDescription(e.target.value); if (e.target.value.trim().length >= 30) setErrors(er => ({ ...er, description: undefined })); }}
                    />
                    <div className="char-count-row">
                        {errors.description && <p className="field-error">{errors.description}</p>}
                        <span className={`char-count ${description.length > 1800 ? 'char-warn' : ''}`}>{description.length}/2000</span>
                    </div>
                </div>

                <div className="form-group">
                    <label>Location (Optional)</label>
                    <div className="input-wrapper">
                        <MapPin size={20} className="input-icon text-muted" />
                        <input
                            className="form-input padding-left"
                            type="text"
                            placeholder="Enter location or area"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                    </div>
                </div>

                {/* Evidence Upload */}
                <div className="form-group">
                    <label>Evidence (Optional)</label>
                    <p className="upload-hint">Attach photos or videos as supporting evidence. Max 5 files.</p>

                    {/* Upload Drop Zone */}
                    <div
                        className="upload-zone"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*,video/*"
                            multiple
                            style={{ display: 'none' }}
                            onChange={handleFileChange}
                        />
                        <div className="upload-zone-inner">
                            <div className="upload-icon-wrap">
                                <Upload size={28} className="text-navy" />
                            </div>
                            <p className="upload-cta">Tap to upload photos or videos</p>
                            <div className="upload-type-tags">
                                <span className="upload-tag"><Image size={12} /> Photos</span>
                                <span className="upload-tag"><Video size={12} /> Videos</span>
                                <span className="upload-tag"><Camera size={12} /> Camera</span>
                            </div>
                        </div>
                    </div>

                    {/* Previews */}
                    {mediaFiles.length > 0 && (
                        <div className="media-preview-grid">
                            {mediaFiles.map((m, i) => (
                                <div key={i} className="media-thumb">
                                    {m.type === 'image' ? (
                                        <img src={m.preview} alt={`upload-${i}`} className="thumb-img" />
                                    ) : (
                                        <video src={m.preview} className="thumb-img" />
                                    )}
                                    <div className="thumb-type-badge">
                                        {m.type === 'image' ? <Image size={10} /> : <Video size={10} />}
                                    </div>
                                    <button
                                        className="thumb-remove"
                                        onClick={(e) => { e.stopPropagation(); removeMedia(i); }}
                                        type="button"
                                        aria-label="Remove"
                                    >
                                        <X size={12} />
                                    </button>
                                </div>
                            ))}
                            {mediaFiles.length < 5 && (
                                <div className="media-thumb add-more" onClick={() => fileInputRef.current?.click()}>
                                    <Upload size={20} className="text-muted" />
                                    <span>Add more</span>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <button className="submit-btn" onClick={handleSubmit}>
                    Submit Report
                </button>

            </main>
        </div>
    );
}
