import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Lock, Unlock, Eye } from 'lucide-react';

export default function ThemeShowcase() {
  const colors = [
    { name: 'Neon Green', hex: '#00ff41', usage: 'Primária, Sucesso' },
    { name: 'Cyber Blue', hex: '#00d9ff', usage: 'Secundária, Inputs' },
    { name: 'Neon Pink', hex: '#ff006e', usage: 'Erro, Alerta' },
    { name: 'Amber/Gold', hex: '#ffaa00', usage: 'Aviso' },
    { name: 'Midnight Black', hex: '#050812', usage: 'Background' },
    { name: 'Dark Surface', hex: '#1a1f3a', usage: 'Cards' },
  ];

  const animations = [
    { name: 'glowPulse', description: 'Pulso contínuo com brilho' },
    { name: 'cyberFlicker', description: 'Cintilação estilo hacker' },
    { name: 'slideInFromTop', description: 'Entrada do topo' },
    { name: 'bounceIn', description: 'Entrada com bounce' },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #050812 0%, #0a0e27 100%)',
      padding: '40px 20px',
      fontFamily: '"Space Grotesk", sans-serif',
      color: '#e0f7ff',
    }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', marginBottom: 60 }}
      >
        <h1 style={{
          fontSize: 40,
          fontWeight: 800,
          fontFamily: '"Roboto Mono", monospace',
          textTransform: 'uppercase',
          color: '#00ff41',
          textShadow: '0 0 20px #00ff41',
          letterSpacing: 2,
          marginBottom: 10,
        }}>
          ⚡ CIPHER MATRIX ⚡
        </h1>
        <p style={{
          fontSize: 14,
          color: '#00d9ff',
          fontFamily: '"Roboto Mono", monospace',
          letterSpacing: 1,
        }}>
          &gt; Cyberpunk / Hacker Theme Showcase
        </p>
      </motion.div>

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Colors Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{ marginBottom: 60 }}
        >
          <h2 style={{
            fontSize: 24,
            fontWeight: 700,
            fontFamily: '"Roboto Mono", monospace',
            color: '#00d9ff',
            textShadow: '0 0 10px #00d9ff',
            marginBottom: 30,
            textTransform: 'uppercase',
            letterSpacing: 1,
          }}>
            🎨 Paleta de Cores
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 20,
          }}>
            {colors.map((color, idx) => (
              <motion.div
                key={color.hex}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                style={{
                  border: '2px solid #00d9ff',
                  borderRadius: 8,
                  padding: 20,
                  background: 'linear-gradient(135deg, rgba(10, 14, 39, 0.8), rgba(26, 31, 58, 0.6))',
                  boxShadow: '0 0 20px rgba(0, 217, 255, 0.2)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 15, marginBottom: 10 }}>
                  <div style={{
                    width: 60,
                    height: 60,
                    background: color.hex,
                    borderRadius: 4,
                    border: '2px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: `0 0 20px ${color.hex}80`,
                  }} />
                  <div>
                    <div style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: '#00ff41',
                      fontFamily: '"Roboto Mono", monospace',
                    }}>
                      {color.name}
                    </div>
                    <div style={{
                      fontSize: 12,
                      color: '#a8dadc',
                      fontFamily: '"Roboto Mono", monospace',
                      letterSpacing: 0.5,
                    }}>
                      {color.hex}
                    </div>
                  </div>
                </div>
                <div style={{
                  fontSize: 12,
                  color: '#00d9ff',
                  fontFamily: '"Roboto Mono", monospace',
                }}>
                  → {color.usage}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Buttons Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{ marginBottom: 60 }}
        >
          <h2 style={{
            fontSize: 24,
            fontWeight: 700,
            fontFamily: '"Roboto Mono", monospace',
            color: '#00d9ff',
            textShadow: '0 0 10px #00d9ff',
            marginBottom: 30,
            textTransform: 'uppercase',
            letterSpacing: 1,
          }}>
            🔘 Componentes Interativos
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 20,
          }}>
            {/* Green Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              style={{
                padding: 12,
                border: '2px solid #00ff41',
                background: 'linear-gradient(135deg, #00ff41, #00d9ff)',
                color: '#050812',
                fontSize: 13,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
                fontFamily: '"Roboto Mono", monospace',
                borderRadius: 4,
                cursor: 'pointer',
                boxShadow: '0 0 20px rgba(0, 255, 65, 0.5)',
              }}
            >
              <Zap size={14} style={{ marginRight: 6, display: 'inline' }} />
              Ativa
            </motion.button>

            {/* Blue Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              style={{
                padding: 12,
                border: '2px solid #00d9ff',
                background: 'linear-gradient(135deg, #00d9ff, #00ff41)',
                color: '#050812',
                fontSize: 13,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
                fontFamily: '"Roboto Mono", monospace',
                borderRadius: 4,
                cursor: 'pointer',
                boxShadow: '0 0 20px rgba(0, 217, 255, 0.5)',
              }}
            >
              <Lock size={14} style={{ marginRight: 6, display: 'inline' }} />
              Secundária
            </motion.button>

            {/* Pink Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              style={{
                padding: 12,
                border: '2px solid #ff006e',
                background: 'rgba(255, 0, 110, 0.15)',
                color: '#ff006e',
                fontSize: 13,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
                fontFamily: '"Roboto Mono", monospace',
                borderRadius: 4,
                cursor: 'pointer',
                boxShadow: '0 0 20px rgba(255, 0, 110, 0.3)',
              }}
            >
              <Unlock size={14} style={{ marginRight: 6, display: 'inline' }} />
              Perigo
            </motion.button>

            {/* Input Demo */}
            <motion.input
              type="text"
              placeholder="Input com foco..."
              style={{
                padding: 12,
                border: '2px solid #00d9ff',
                background: 'linear-gradient(135deg, rgba(10, 14, 39, 0.8), rgba(26, 31, 58, 0.6))',
                color: '#00ff41',
                fontSize: 13,
                fontFamily: '"Roboto Mono", monospace',
                borderRadius: 4,
                caretColor: '#00ff41',
                outline: 'none',
              }}
            />
          </div>
        </motion.div>

        {/* Animations Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          style={{ marginBottom: 60 }}
        >
          <h2 style={{
            fontSize: 24,
            fontWeight: 700,
            fontFamily: '"Roboto Mono", monospace',
            color: '#00d9ff',
            textShadow: '0 0 10px #00d9ff',
            marginBottom: 30,
            textTransform: 'uppercase',
            letterSpacing: 1,
          }}>
            ✨ Animações Disponíveis
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 20,
          }}>
            {animations.map((anim, idx) => (
              <motion.div
                key={anim.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + idx * 0.1 }}
                style={{
                  border: '2px solid #00ff41',
                  borderRadius: 8,
                  padding: 20,
                  background: 'linear-gradient(135deg, rgba(0, 255, 65, 0.08), rgba(0, 217, 255, 0.05))',
                  boxShadow: '0 0 15px rgba(0, 255, 65, 0.2)',
                }}
              >
                <div style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#00ff41',
                  fontFamily: '"Roboto Mono", monospace',
                  marginBottom: 8,
                  textTransform: 'uppercase',
                }}>
                  .{anim.name}
                </div>
                <div style={{
                  fontSize: 12,
                  color: '#a8dadc',
                  fontFamily: '"Roboto Mono", monospace',
                }}>
                  {anim.description}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{
            border: '2px solid #00d9ff',
            borderRadius: 8,
            padding: 30,
            background: 'linear-gradient(135deg, rgba(0, 217, 255, 0.1), rgba(0, 255, 65, 0.05))',
            boxShadow: '0 0 30px rgba(0, 217, 255, 0.2), inset 0 0 20px rgba(0, 255, 65, 0.05)',
          }}
        >
          <h2 style={{
            fontSize: 20,
            fontWeight: 700,
            fontFamily: '"Roboto Mono", monospace',
            color: '#00ff41',
            marginBottom: 20,
            textTransform: 'uppercase',
            letterSpacing: 1,
          }}>
            📋 Características do Tema
          </h2>

          <ul style={{
            listStyle: 'none',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 15,
          }}>
            {[
              '✓ Efeitos Glow em Componentes',
              '✓ Digital Rain Background Animado',
              '✓ Tipografia Monospace Terminal',
              '✓ Transições Suaves 0.3s',
              '✓ Scrollbar Estilizada Neon',
              '✓ Colors Status (Success/Error/Warning)',
              '✓ Bordas Finas & Cantos Retos',
              '✓ Grid Background Sutil',
            ].map((feature) => (
              <li
                key={feature}
                style={{
                  color: '#00ff41',
                  fontFamily: '"Roboto Mono", monospace',
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: 0.5,
                }}
              >
                {feature}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={{
            textAlign: 'center',
            marginTop: 60,
            paddingTop: 30,
            borderTop: '2px solid rgba(0, 255, 65, 0.2)',
          }}
        >
          <p style={{
            fontSize: 14,
            color: '#00d9ff',
            fontFamily: '"Roboto Mono", monospace',
            letterSpacing: 1,
          }}>
            Tema Cyberpunk/Hacker Desenvolvido com ❤️
          </p>
          <p style={{
            fontSize: 12,
            color: '#a8dadc',
            marginTop: 10,
            fontFamily: '"Roboto Mono", monospace',
          }}>
            Ver THEME_DOCUMENTATION.md para guia completo
          </p>
        </motion.div>
      </div>
    </div>
  );
}
