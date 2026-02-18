import React from 'react';
import { useQuery } from "convex/react";
import { api } from "../api";
import { useNavigate } from 'react-router-dom';

const Option = ({ computer, onSelect }) => {
    return (
        <button
            className="glass-card"
            onClick={() => onSelect(computer)}
            style={{
                padding: '30px',
                textAlign: 'left',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <h3 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--accent-cyan)' }}>{computer.operating_system}</h3>
                <span style={{
                    background: 'rgba(255,255,255,0.1)',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    border: '1px solid rgba(255,255,255,0.2)'
                }}>
                    ID: {computer.host_id.slice(-4)}
                </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                <div><strong>RAM:</strong> {computer.ram_available}</div>
                <div><strong>Arch:</strong> {computer.cpu_arch_type}</div>
                <div><strong>Ver:</strong> {computer.os_version_info}</div>
                <div><strong>Status:</strong> <span style={{ color: '#00ff88' }}>Available</span></div>
            </div>
        </button>
    );
}

const Select = () => {
    const computers = useQuery(api.listAvailableCompute);
    const navigate = useNavigate();

    const handleSelect = (computer) => {
        console.log("Selected computer:", computer);
        navigate('/run', { state: { computer } });
    };

    if (computers === undefined) {
        return <div className="flex-center" style={{ height: '100vh', flexDirection: 'column' }}>
            <div style={{ width: '40px', height: '40px', border: '3px solid rgba(255,255,255,0.1)', borderTopColor: 'var(--accent-cyan)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
            <p style={{ marginTop: '20px', color: 'var(--text-muted)' }}>Searching for compute nodes...</p>
            <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
        </div>;
    }

    return (
        <div className="container" style={{ padding: '60px 20px' }}>
            <header style={{ marginBottom: '40px', textAlign: 'center' }}>
                <h1 className="text-gradient" style={{ fontSize: '3rem' }}>Select Compute Node</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Choose a machine from the global network to run your workload.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
                {computers.length === 0 ? (
                    <div className="glass-panel" style={{ gridColumn: '1 / -1', padding: '60px', textAlign: 'center' }}>
                        <h3 style={{ color: 'var(--text-muted)' }}>No compute nodes currently available.</h3>
                        <p>Run the Python CLI on a machine to register it as a host.</p>
                    </div>
                ) : (
                    computers.map(comp => (
                        <Option key={comp._id} computer={comp} onSelect={handleSelect} />
                    ))
                )}
            </div>
        </div>
    );
};

export default Select;
