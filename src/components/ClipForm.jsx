import { useState } from 'react';
import { createClip, getClipDownloadUrl } from '../services/api';

export const ClipForm = () => {
  const [formData, setFormData] = useState({
    videoUrl: '',
    start: '',
    end: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const data = await createClip({
        videoUrl: formData.videoUrl,
        start: formData.start || null,
        end: formData.end || null,
      });

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setFormData({ videoUrl: '', start: '', end: '' });
    setError(null);
    setResult(null);
  };

  return (
    <div className="clip-form-container">
      <form onSubmit={handleSubmit} className="clip-form" aria-label="Video clip creation form">
        <div className="form-group">
          <label htmlFor="videoUrl">
            Video URL <span aria-label="required">*</span>
          </label>
          <input
            type="url"
            id="videoUrl"
            name="videoUrl"
            value={formData.videoUrl}
            onChange={handleChange}
            required
            disabled={loading}
            placeholder="https://youtube.com/watch?v=..."
            aria-describedby="videoUrl-help"
          />
          <small id="videoUrl-help">Enter a YouTube or other supported video URL</small>
        </div>

        <div className="form-group">
          <label htmlFor="start">Start Time (optional)</label>
          <input
            type="text"
            id="start"
            name="start"
            value={formData.start}
            onChange={handleChange}
            disabled={loading}
            placeholder="00:00:10 or 10"
            aria-describedby="start-help"
          />
          <small id="start-help">Format: HH:MM:SS or seconds (e.g., 10)</small>
        </div>

        <div className="form-group">
          <label htmlFor="end">End Time (optional)</label>
          <input
            type="text"
            id="end"
            name="end"
            value={formData.end}
            onChange={handleChange}
            disabled={loading}
            placeholder="00:01:30 or 90"
            aria-describedby="end-help"
          />
          <small id="end-help">Format: HH:MM:SS or seconds (e.g., 90)</small>
        </div>

        <div className="form-actions">
          <button type="submit" disabled={loading || !formData.videoUrl} className="btn-primary">
            {loading ? 'Creating Clip...' : 'Create Clip'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            disabled={loading}
            className="btn-secondary"
          >
            Reset
          </button>
        </div>
      </form>

      {error && (
        <div className="alert alert-error" role="alert" aria-live="polite">
          <strong>Error:</strong> {error}
        </div>
      )}

      {result && result.success && (
        <div className="alert alert-success" role="alert" aria-live="polite">
          <h3>Clip Created Successfully!</h3>
          <p>
            <strong>File:</strong> {result.file_name}
          </p>
          <a
            href={getClipDownloadUrl(result.file_name)}
            download
            className="btn-download"
            aria-label={`Download clip ${result.file_name}`}
          >
            Download Clip
          </a>
        </div>
      )}
    </div>
  );
};
