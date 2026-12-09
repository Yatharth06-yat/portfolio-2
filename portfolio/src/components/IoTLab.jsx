import React, { useState } from 'react';
import EditorialIoTLab from './3d/EditorialIoTLab';
import { IOT_HARDWARE_SYSTEM } from '../data/portfolioData';

export default function IoTLab() {
  const [selectedHardware, setSelectedHardware] = useState({
    name: 'ESP32 Dual-Core Xtensa MCU',
    purpose: 'Core computing unit running FreeRTOS, reading multispectral gas and temperature telemetry, driving motor PWM, and streaming packets.',
    tech: 'Embedded C++, FreeRTOS, Wi-Fi 802.11 b/g/n, BLE',
    project: 'TERRANEX Rescue Rover'
  });

  return (
    <section id="iot-lab" className="section-cream" style={{ borderTop: '2px solid var(--color-black)' }}>
      <div className="container">
        {/* Section Tag */}
        <div className="editorial-tag">
          [ 03 // PHYSICAL HARDWARE & EMBEDDED LAB ]
        </div>

        {/* Heading & Subtitle */}
        <div style={{ maxWidth: '850px', marginBottom: '3.5rem' }}>
          <h2 className="editorial-title">
            From circuits<br />
            <span className="editorial-italic" style={{ color: 'var(--color-purple)' }}>to intelligence.</span>
          </h2>
          <p className="editorial-sub" style={{ fontSize: '1.15rem' }}>
            "I enjoy building systems that connect sensors, hardware, data, and intelligent software."
          </p>
        </div>

        {/* 3D Hardware Laboratory & Inspector */}
        <div className="editorial-grid-hero" style={{ alignItems: 'center', marginBottom: '4rem' }}>
          {/* 3D Silicon Plinth */}
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '2px solid var(--color-black)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            boxShadow: '8px 8px 0 var(--color-black)'
          }}>
            <EditorialIoTLab onSelectHardware={(item) => setSelectedHardware(item)} />
          </div>

          {/* Component Inspection Dossier */}
          <div>
            <div className="card-lavender" style={{ backgroundColor: '#FAF8EB', border: '2px solid #171717', padding: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <span className="editorial-tag" style={{ margin: 0, backgroundColor: 'var(--color-yellow)' }}>
                  COMPONENT INSPECTED
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#171717' }}>
                  SILICON BENCH v2.6
                </span>
              </div>

              <h3 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.75rem',
                color: 'var(--color-black)',
                marginBottom: '0.75rem',
                lineHeight: '1.2'
              }}>
                {selectedHardware.name}
              </h3>

              <p style={{
                fontSize: '1rem',
                color: 'var(--color-black)',
                lineHeight: '1.6',
                marginBottom: '1.5rem'
              }}>
                {selectedHardware.purpose}
              </p>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                borderTop: '1.5px solid #171717',
                paddingTop: '1.25rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem'
              }}>
                <div>
                  <span style={{ color: 'var(--color-muted-gray)', display: 'block', fontSize: '0.7rem' }}>UNDERLYING TECH</span>
                  <span style={{ color: 'var(--color-black)', fontWeight: '700' }}>{selectedHardware.tech}</span>
                </div>
                <div>
                  <span style={{ color: 'var(--color-muted-gray)', display: 'block', fontSize: '0.7rem' }}>PRIMARY PROJECT</span>
                  <span style={{ color: 'var(--color-purple)', fontWeight: '700' }}>{selectedHardware.project}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Skills Grid with Yellow Road Signs */}
        <div>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
            fontWeight: '700',
            color: 'var(--color-black)',
            letterSpacing: '0.08em',
            marginBottom: '1.5rem',
            textTransform: 'uppercase'
          }}>
            [ EMBEDDED SYSTEM DOMAINS ]
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.25rem'
          }}>
            {[
              {
                title: 'MICROCONTROLLERS',
                items: 'ESP32, ESP32-CAM, Arduino, Raspberry Pi 5'
              },
              {
                title: 'SENSORS & ACQUISITION',
                items: 'DHT11, MQ-2, MQ-4, HC-SR04, MPU6050, Wheel Encoders'
              },
              {
                title: 'EMBEDDED C/C++',
                items: 'Arduino IDE, GPIO Interfacing, PWM, Interrupts, Bare-Metal'
              },
              {
                title: 'COMMUNICATION BUSES',
                items: 'UART, I2C, SPI, Wi-Fi Socket Streams, Telemetry'
              },
              {
                title: 'EDGE COMPUTING',
                items: 'Real-Time Monitoring, Telemetry Ingestion, Edge AI Models'
              }
            ].map((box, bIdx) => (
              <div
                key={bIdx}
                className="signboard-yellow"
                style={{
                  backgroundColor: bIdx % 2 === 0 ? 'var(--color-yellow)' : 'var(--color-lavender)',
                  padding: '1.25rem'
                }}
              >
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  color: 'var(--color-black)',
                  letterSpacing: '0.06em',
                  marginBottom: '6px'
                }}>
                  {box.title}
                </div>
                <div style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: 'var(--color-black)',
                  lineHeight: '1.4'
                }}>
                  {box.items}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
