const { useState } = React;

const charactersData = [
    { 
        id: 1, 
        name: 'Noctis Lucis Caelum', 
        img: './img/noctis.jpg', 
        summary: 'Heir to the Lucian throne. Bears the burden of the Crystal. His eyes shift to crimson when invoking his ethereal armiger. A prince bound by a tragic destiny.' 
    },
    { 
        id: 2, 
        name: 'Stella Nox Fleuret', 
        img: './img/stella.jpg', 
        summary: 'Princess of Tenebrae. Shares the ability to see the "Light of Expiring Souls" with Noctis after a near-death experience. Bound by duty to oppose him.' 
    },
    { 
        id: 3, 
        name: 'Prompto Argentum', 
        img: './img/prompto.jpg', 
        summary: 'A fugitive from another land, wielding advanced firearms. In this iteration, his demeanor is sharp, ruthless, and highly lethal in urban combat.' 
    },
    { 
        id: 4, 
        name: 'Ignis Scientia', 
        img: './img/ignis.jpg', 
        summary: 'The tactical mastermind of the group. Raised alongside the prince to serve as his royal advisor. Cool, calculating, and exceptionally lethal with dual blades.' 
    },
    { 
        id: 5, 
        name: 'Gladiolus Amicitia', 
        img: './img/gladiolus.jpg', 
        summary: 'The sworn shield of the Crown Prince. Eldest son of the noble House Amicitia. A powerhouse of a man who favors heavy greatswords and defends the royal bloodline with his life.' 
    },
    { 
        id: 6, 
        name: 'King Regis Lucis Caelum', 
        img: './img/regis.jpg', 
        summary: 'The reigning monarch of Lucis. He commands the same ethereal weapons as his son, but maintaining the magical barrier over Insomnia is slowly draining his life force.' 
    },
    { 
        id: 7, 
        name: 'Ravus Nox Fleuret', 
        img: './img/ravus.jpg', 
        summary: 'Stella\'s older brother. A man consumed by vengeance and military ambition. His role in the shadow war between Lucis and the Niflheim Empire is bathed in blood.' 
    }
];

const loreData = [
    { id: 1, name: 'Fabula Nova Crystallis', img: './img/fabula.jpg', summary: 'The overarching mythos. A tale of gods, mortals, and the crystals that bind them. "There is nothing either good or bad, but thinking makes it so."' },
    { id: 2, name: 'Goddess Etro', img: './img/etro.jpg', summary: 'The Goddess of Death. She who welcomes the souls of the departed into the unseen realm. Noctis and Stella received her "gift" upon brushing with death.' },
    { id: 3, name: 'The Power of the Crystal', img: './img/crystal.jpg', summary: 'The ultimate source of magic and political power. Lucis holds the last active Crystal, granting the royal bloodline the ability to conjure weapons and erect a magical barrier over Insomnia.' }
];

const worldsData = [
    { id: 1, name: 'Insomnia (Lucis)', img: './img/insomnia.jpg', summary: 'The last bastion of magic. A modern metropolis heavily inspired by Shinjuku, Tokyo, shrouded in an eternal night to protect the final Crystal.' },
    { id: 2, name: 'Tenebrae', img: './img/tene.jpg', summary: 'An aristocratic, gothic nation ruled by the Fleuret family. A land of rigid traditions, currently under the oppressive shadow of Niflheim.' },
    { id: 3, name: 'Niflheim Empire', img: './img/niflheim.jpg', summary: 'A supreme militaristic superpower relying on advanced Magitek machinery rather than magic. Their singular goal is world domination and the seizure of the Lucian Crystal.' },
    { id: 4, name: 'Accordo', img: './img/accordo.jpg', summary: 'A maritime city-state characterized by its canals and vibrant culture. Allied with Lucis, yet politically vulnerable to the encroaching forces of the Empire.' },
    { id: 5, name: 'Solheim', img: './img/solheim.jpg', summary: 'An ancient, technologically supreme civilization that fell to ruin millennia ago. Their lost technology forms the basis of modern Niflheim weaponry.' }
];

const arsenalData = [
    { id: 1, name: 'Engine Blade', img: './img/engine.jpg', summary: 'A mechanical marvel featuring a motorcycle engine built into the hilt. The signature weapon of the Lucian royal line.' },
    { id: 2, name: 'Phantom Swords (Armiger)', img: './img/armiger.jpg', summary: 'Ethereal crystalline weapons summoned at will. Noctis can command them to attack autonomously or use them to teleport.' }
];

const WikiCard = ({ item }) => {
    return (
        <article className="wiki-card">
            <img className="wiki-card__img" src={item.img} alt={item.name} />
            <h2 className="wiki-card__name">{item.name}</h2>
            <p className="wiki-card__summary">{item.summary}</p>
        </article>
    );
};

function App() {
  const [activeTab, setActiveTab] = useState('Characters');

  const tabs = ['Characters', 'Lore', 'Worlds', 'Arsenal', 'Archives'];

  const renderContent = () => {

    if (activeTab === 'Archives') {
        return (
            <div style={{ textAlign: 'center', animation: 'fadeIn 0.5s ease' }}>
                <h2 style={{ marginBottom: '20px', letterSpacing: '2px' }}>Classified Combat Footage (2011/2013)</h2>
                <div style={{ 
                    position: 'relative', 
                    paddingBottom: '56.25%', 
                    height: 0, 
                    overflow: 'hidden', 
                    border: '1px solid var(--glass-border-bold)',
                    boxShadow: '0 0 30px rgba(255, 255, 255, 0.1)',
                    background: '#000'
                }}>
                    <iframe 
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                        src="https://www.youtube.com/embed/IcUSXub_ypU?autoplay=0&rel=0&theme=dark&color=white" 
                        title="FF Versus XIII Gameplay" 
                        frameBorder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen>
                        </iframe>
                </div>
                <p style={{ marginTop: '20px', color: 'var(--grey-slate)', fontStyle: 'italic' }}>Footage extracted from the DKS3713 and E3 archives. Property of the Lucian Crown.</p>
            </div>
        );
    }

    let currentData = [];
    switch(activeTab) {
        case 'Characters': currentData = charactersData; break;
        case 'Lore': currentData = loreData; break;
        case 'Worlds': currentData = worldsData; break;
        case 'Arsenal': currentData = arsenalData; break;
        default: currentData = [];
    }

    return (
        <div className="wiki-grid">
            {currentData.map(item => (
                <WikiCard key={item.id} item={item} />
            ))}
        </div>
    );
  };

  return (
    <div className="wiki-container">
      <header className="header">
        <h1 className="header__title">VERSUS XIII</h1>
        <p className="header__subtitle">A fantasy based on reality</p>
      </header>
      
      <nav className="wiki-nav">
        {tabs.map(tab => (
            <button 
                key={tab}
                className={`wiki-btn ${activeTab === tab ? 'wiki-btn--active' : ''}`}
                onClick={() => setActiveTab(tab)}
            >
                {tab}
            </button>
        ))}
      </nav>

      <main className="wiki-content">
        {renderContent()}
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);