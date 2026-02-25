'use client';

import { useState } from 'react';
import SegmentedControl from '@/components/SegmentedControl';
import Accordion from '@/components/Accordion';
import Stepper from '@/components/Stepper';
import Toggle from '@/components/Toggle';

export default function SurveysPage() {
    const [segIndex, setSegIndex] = useState(0);

    return (
        <>
            <h2 className="section-header">Survey Data Entry</h2>

            <SegmentedControl
                segments={['First Entry', 'Peripheral Entry']}
                defaultIndex={0}
                onChange={(idx) => setSegIndex(idx)}
            />

            <p style={{ fontSize: '13px', color: 'var(--secondary)', marginBottom: '14px' }}>
                {segIndex === 0
                    ? 'All fields are blank — enter survey data from scratch.'
                    : 'Auto-filled with historical data from previous surveys.'}
            </p>

            <div className="card animate-in">
                {/* Hull */}
                <Accordion icon="🚢" title="Hull">
                    <Stepper title="Hull Plates" subtitle="Thickness readings (mm)" initial={segIndex === 0 ? 8 : 12} />
                    <Toggle label="Satisfactory" checked={true} small />
                </Accordion>

                {/* Machinery */}
                <Accordion icon="⚙️" title="Machinery">
                    <Stepper title="Engine Hours" subtitle="Total running hours" initial={segIndex === 0 ? 0 : 1200} />
                    <Toggle label="Satisfactory" checked={false} small />
                </Accordion>

                {/* LSA — default open */}
                <Accordion icon="🛟" title="Life Saving Appliances (LSA)" defaultOpen={true}>
                    <Stepper title="Life Rafts" subtitle="Quantity onboard" initial={segIndex === 0 ? 0 : 4} />
                    <Toggle label="Satisfactory" checked={true} small />
                    <div style={{ marginTop: '8px' }}></div>
                    <Stepper title="Life Jackets" subtitle="Adult size onboard" initial={segIndex === 0 ? 0 : 12} />
                    <Toggle label="Satisfactory" checked={true} small />
                </Accordion>

                {/* FFA */}
                <Accordion icon="🧯" title="Firefighting Appliances (FFA)">
                    <Stepper title="Extinguishers" subtitle="Quantity onboard" initial={segIndex === 0 ? 0 : 6} />
                    <Toggle label="Satisfactory" checked={false} small />
                </Accordion>
            </div>

            <button className="btn-primary">Submit Survey Data</button>
        </>
    );
}
