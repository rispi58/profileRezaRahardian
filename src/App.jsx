import React from 'react';
import './App.css';

const App = () => {
  // Data props untuk komponen
  const profileData = {
    nama: "Reza Rahadian Matulessy",
    profesi: "Actor, Director, Presenter, Model and Brand Ambassador, Model",
    foto: "https://c.inilah.com/reborn/2024/09/Snapinsta_app_422084958_18410217316001133_4852729856775960329_n_1080_11zon_7cf7a7d162.jpg",
    
    dataDiri: [
      { label: "Tanggal Lahir", value: "5 Maret 1987" },
      { label: "Tempat Lahir", value: "Bogor" },
      { label: "Agama", value: "Islam" },
      { label: "Kebangsaan", value: "Indonesia" },
      { label: "Jenis Kelamin", value: "Laki-laki" },
      { label: "Status", value: "Belum Menikah" }
    ],
    
    penghargaan: [
      { 
        tahun: "2018", 
        deskripsi: "TOP 10 Asia Awards - Asia Film Award: Indonesia's Inspiring Talent" 
      },
      { 
        tahun: "2017", 
        deskripsi: "Indonesian Movie Actor Awards - Best Actor, Favorite Male Actor, Best Ensemble" 
      },
      { 
        tahun: "2016", 
        deskripsi: "Indonesian Film Festival: Best Leading Actor" 
      }
    ],
    
    filmografi: [
      {
        judul: "My Stupid Boss",
        deskripsi: "Serperan sebagai \"Bossman\" di film komedi Indonesia-Malaysia."
      },
      {
        judul: "Habibie & Ainun",
        deskripsi: "Film drama blogik, berperan sebagai B.J. Habibie, President Republic Indonesia ke-3."
      },
      {
        judul: "Critical Eleven",
        deskripsi: "Film adaptasi novel ilka Natasya, berperan sebagai pemeran laki-laki utama, \"Ale\"."
      },
      {
        judul: "Surat dari Praha",
        deskripsi: "Film drama romantis, berperan sebagai \"Jan\"."
      }
    ]
  };

  const ProfileSection = ({ title, type, data }) => {
    const renderContent = () => {
      switch (type) {
        case 'data-diri':
          return (
            <div className="info-grid">
              {data.map((item, index) => (
                <div key={index} className="info-item">
                  <span className="info-label">{item.label}:</span>
                  <span className="info-value">{item.value}</span>
                </div>
              ))}
            </div>
          );
        
        case 'penghargaan':
          return (
            <div className="awards-list">
              {data.map((award, index) => (
                <div key={index} className="award-item">
                  <span className="award-year">{award.tahun}</span>
                  <span className="award-detail">{award.deskripsi}</span>
                </div>
              ))}
            </div>
          );
        
        case 'filmografi':
          return (
            <div className="filmography-list">
              {data.map((film, index) => (
                <div key={index} className="film-item">
                  <h3>{film.judul}</h3>
                  <p>{film.deskripsi}</p>
                </div>
              ))}
            </div>
          );
        
        default:
          return null;
      }
    };

    return (
      <section className="profile-section">
        <h2>{title}</h2>
        {renderContent()}
      </section>
    );
  };

  // Komponen utama profil
  const RezaProfile = (props) => {
    const { 
      foto,
      nama, 
      profesi, 
      dataDiri, 
      penghargaan, 
      filmografi 
    } = props;

    return (
      <div className="profile-container">
        <header className="profile-header">
          <img src={foto} alt={nama} className="profile-photo" />
          <h1>{nama}</h1>
          <p className="profile-subtitle">{profesi}</p>
        </header>
        
        <div className="profile-content">
          {/* Section Data Diri */}
          <ProfileSection 
            title="Data Diri" 
            type="data-diri" 
            data={dataDiri} 
          />
          
          {/* Section Penghargaan */}
          <ProfileSection 
            title="Penghargaan" 
            type="penghargaan" 
            data={penghargaan} 
          />
          
          {/* Section Filmografi */}
          <ProfileSection 
            title="Filmografi" 
            type="filmografi" 
            data={filmografi} 
          />
        </div>
      </div>
    );
  };

  return (
    <div className="App">
      <RezaProfile {...profileData} />
    </div>
  );
};

export default App;