import Header from './Header';

export default function App() {
    return (
        <div>
            <Header />
            <main style={{ padding: '40px', fontFamily: 'sans-serif' }}>
                <h2>Привет! Это React-приложение в Docker-контейнере.</h2>
                <ul>
                    <li>✅ React (Vite)</li>
                    <li>✅ Docker</li>
                    <li>✅ Nginx</li>
                </ul>
            </main>
        </div>
    );
}