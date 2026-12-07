import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/axiosConfig';
import './MesFactures.css';

const MesFactures = () => {
  const [factures, setFactures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [downloadingId, setDownloadingId] = useState(null);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchFactures = async () => {
      try {
        const res = await api.get('/reservations/factures');
        setFactures(res.data.factures || []);
        setLoading(false);
      } catch (err) {
        console.error('Erreur fetch factures:', err);
        setError('Erreur chargement factures');
        setLoading(false);
      }
    };

    fetchFactures();
  }, [token, navigate]);

  const handleDownload = async (facture) => {
    try {
      setDownloadingId(facture.id);
      const res = await api.get(`/reservations/${facture.id}/facture/download`, {
        responseType: 'blob',
      });

      const blobUrl = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `facture_${facture.id}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error('Erreur téléchargement facture:', err);
      alert('Impossible de télécharger la facture pour le moment.');
    } finally {
      setDownloadingId(null);
    }
  };

  if (loading) return <div className="loading">Chargement factures...</div>;
  if (error) {
    return (
      <div className="error">
        {error} <button onClick={() => navigate('/dashboard-client')}>Retour</button>
      </div>
    );
  }

  return (
    <div className="mes-factures-container">
      <section className="hero-factures">
        <h1>Mes Factures</h1>
        <p>Vos reçus de paiement</p>
      </section>
      <div className="factures-wrapper">
        {factures.length === 0 ? (
          <p>
            Aucune facture disponible.{' '}
            <button onClick={() => navigate('/mes-reservations')}>Voir mes réservations</button>
          </p>
        ) : (
          <div className="factures-list">
            {factures.map((facture) => (
              <div key={facture.id} className="facture-card">
                <h3>
                  {facture.hotel} - {facture.chambre}
                </h3>
                <p>Dates: {facture.dates}</p>
                <p>Total: {facture.total} €</p>
                <p>Paiement: {facture.datePaiement}</p>
                <button
                  onClick={() => handleDownload(facture)}
                  disabled={downloadingId === facture.id}
                >
                  {downloadingId === facture.id ? 'Téléchargement...' : 'Télécharger PDF'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MesFactures;