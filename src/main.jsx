import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import '@mantine/core/styles.css';
import './index.css';
import { MantineProvider, createTheme } from '@mantine/core';

const theme = createTheme({
    primaryColor: 'orange',
    fontFamily: 'Outfit, Noto Sans KR, sans-serif',
});

// 2026-02-01 15:06:00
ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <MantineProvider theme={theme} defaultColorScheme="light">
            <App />
        </MantineProvider>
    </React.StrictMode>
);
