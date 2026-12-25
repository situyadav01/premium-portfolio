import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import { AnimatePresence, motion } from 'framer-motion';
import * as THREE from 'three';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { allSkills, skillCategories } from '../../data/seriesData';
import { ErrorBoundary, detectWebGL } from '../ErrorBoundary';
import { useInView } from '../../utils/useInView';
import { EASE, SectionHeading } from './SeriesFx';

function computeOrbitPos(angle, radius, tiltX, tiltZ) {
  const v = new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
  v.applyAxisAngle(new THREE.Vector3(1, 0, 0), tiltX);
  v.applyAxisAngle(new THREE.Vector3(0, 0, 1), tiltZ);
  return v;
}

function Core() {
  const innerRef = useRef();
  const outerRef = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (innerRef.current) innerRef.current.rotation.y = -t * 0.35;
    if (outerRef.current) {
      outerRef.current.rotation.y = t * 0.2;
      outerRef.current.rotation.x = t * 0.1;
    }
  });
  return (
    <group>
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#ff3d5a"
          emissive="#e5132b"
          emissiveIntensity={0.85}
          metalness={0.8}
          roughness={0.22}
        />
      </mesh>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[0.72, 1]} />
        <meshBasicMaterial color="#f4f1ec" wireframe transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

function OrbitRing({ radius, tiltX, tiltZ, color, highlighted, dimmed }) {
  const lineObj = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      pts.push(computeOrbitPos(a, radius, tiltX, tiltZ));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.24 });
    return new THREE.Line(geo, mat);
  }, [radius, tiltX, tiltZ, color]);

  useEffect(() => {
    lineObj.material.opacity = dimmed ? 0.05 : highlighted ? 0.72 : 0.24;
  }, [lineObj, dimmed, highlighted]);

  useEffect(() => () => {
    lineObj.geometry.dispose();
    lineObj.material.dispose();
  }, [lineObj]);

  return <primitive object={lineObj} />;
}

function SkillNode({ skill, selectedName, onSelect, activeCat }) {
  const ref = useRef();
  const isSel = selectedName === skill.name;
  const dimmed = activeCat !== 'all' && activeCat !== skill.categoryId && !isSel;

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.copy(
      computeOrbitPos(
        skill.angleOffset + clock.getElapsedTime() * skill.speed,
        skill.orbitRadius,
        skill.tiltX,
        skill.tiltZ
      )
    );
  });

  return (
    <group ref={ref}>
      <mesh onClick={() => onSelect(skill.name)}>
        <sphereGeometry args={[isSel ? 0.13 : 0.075, 16, 16]} />
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={isSel ? 1.5 : dimmed ? 0.05 : 0.5}
          metalness={0.75}
          roughness={0.25}
          transparent
          opacity={dimmed ? 0.2 : 1}
        />
      </mesh>
      <Html position={[0, 0.23, 0]} center distanceFactor={7.2}>
        <button
          type="button"
          className={`sorb-chip ${isSel ? 'is-selected' : ''} ${dimmed ? 'is-dim' : ''}`}
          style={{ '--c': skill.color }}
          onClick={() => onSelect(skill.name)}
        >
          <span className="sorb-code">{skill.short}</span>
          <span>{skill.name}</span>
        </button>
      </Html>
    </group>
  );
}

export default function Skills() {
  const [webglOk, setWebglOk] = useState(true);
  const [view, setView] = useState('genres');
  const [activeCat, setActiveCat] = useState('all');
  const [selectedName, setSelectedName] = useState('React.js');
  const [secRef, inView] = useInView('220px 0px');

  useEffect(() => {
    setWebglOk(detectWebGL());
  }, []);

  const visibleSkills = useMemo(
    () => (activeCat === 'all' ? allSkills : allSkills.filter((s) => s.categoryId === activeCat)),
    [activeCat]
  );
  const selected = useMemo(
    () => allSkills.find((s) => s.name === selectedName) || visibleSkills[0] || allSkills[0],
    [selectedName, visibleSkills]
  );

  const step = (dir) => {
    const idx = visibleSkills.findIndex((s) => s.name === selected.name);
    setSelectedName(visibleSkills[(idx + dir + visibleSkills.length) % visibleSkills.length].name);
  };

  const catsToShow =
    activeCat === 'all' ? skillCategories : skillCategories.filter((c) => c.id === activeCat);

  return (
    <section id="skills" ref={secRef} className="series-section">
      <SectionHeading
        kicker="Genres · 16 Tools"
        title="Skills & Stack"
        aside={
          webglOk && (
            <div className="season-tabs">
              <button
                type="button"
                className={`season-tab ${view === 'genres' ? 'is-active' : ''}`}
                onClick={() => setView('genres')}
              >
                Genre Cards
              </button>
              <button
                type="button"
                className={`season-tab ${view === 'orbit' ? 'is-active' : ''}`}
                onClick={() => setView('orbit')}
              >
                3D Orbit
              </button>
            </div>
          )
        }
      />

      <div className="gutter">
        <div className="skill-filter-strip">
          <button
            type="button"
            className={`skill-pill-tab ${activeCat === 'all' ? 'is-active' : ''}`}
            onClick={() => setActiveCat('all')}
          >
            All ({allSkills.length})
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`skill-pill-tab ${activeCat === cat.id ? 'is-active' : ''}`}
              onClick={() => setActiveCat(cat.id)}
            >
              <span className="skill-dot" style={{ background: cat.color }} />
              {cat.label} (0{cat.skills.length})
            </button>
          ))}
        </div>

        {view === 'orbit' && webglOk ? (
          <div className="sskills-split">
            <div className="sorbit-box">
              <ErrorBoundary fallback={null}>
                {inView && (
                  <Canvas
                    dpr={[1, 1.6]}
                    camera={{ position: [0, 0.75, 7.6], fov: 42 }}
                    gl={{ antialias: true, alpha: true }}
                  >
                    <ambientLight intensity={0.6} />
                    <pointLight position={[5, 5, 5]} intensity={10} color="#ff3d5a" />
                    <pointLight position={[-5, -3, -4]} intensity={7} color="#60a5fa" />
                    <Core />
                    {skillCategories.map((cat) => (
                      <OrbitRing
                        key={cat.id}
                        radius={cat.orbitRadius}
                        tiltX={cat.tiltX}
                        tiltZ={cat.tiltZ}
                        color={cat.color}
                        highlighted={activeCat === cat.id}
                        dimmed={activeCat !== 'all' && activeCat !== cat.id}
                      />
                    ))}
                    {allSkills.map((sk) => (
                      <SkillNode
                        key={sk.name}
                        skill={sk}
                        selectedName={selected.name}
                        onSelect={setSelectedName}
                        activeCat={activeCat}
                      />
                    ))}
                    <OrbitControls
                      enableZoom={false}
                      enablePan={false}
                      autoRotate
                      autoRotateSpeed={0.35}
                      enableDamping
                    />
                  </Canvas>
                )}
              </ErrorBoundary>
            </div>

            <aside className="sinspector">
              <div className="sinspector-top">
                <span className="sinspector-k">SKILL PROFILE</span>
                <div className="sinspector-nav">
                  <button type="button" onClick={() => step(-1)} aria-label="Previous skill">
                    <ChevronLeft size={14} />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Next skill">
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.name}
                  className="sinspector-body"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE }}
                >
                  <div className="sinspector-title-row">
                    <div className="sinspector-badge" style={{ '--c': selected.color }}>
                      {selected.short}
                    </div>
                    <div>
                      <h3>{selected.name}</h3>
                      <span className="sinspector-cat">{selected.categoryLabel}</span>
                    </div>
                  </div>
                  <div className="sinspector-stage">
                    <span>STAGE</span>
                    <strong style={{ color: selected.color }}>{selected.level}</strong>
                  </div>
                  <p className="sinspector-desc">{selected.summary}</p>
                  <div className="sinspector-used">
                    <span>APPLIED IN</span>
                    <div>
                      {selected.usedIn.map((u) => (
                        <small key={u}>{u}</small>
                      ))}
                    </div>
                  </div>
                  <a
                    href={selected.url}
                    target="_blank"
                    rel="noreferrer"
                    className="sinspector-doc-btn"
                  >
                    Official Docs <ArrowUpRight size={14} />
                  </a>
                </motion.div>
              </AnimatePresence>
            </aside>
          </div>
        ) : (
          <div className="genre-grid">
            {catsToShow.map((cat) => (
              <div key={cat.id} className="genre-card">
                <div className="genre-head">
                  <span style={{ color: cat.color }}>{cat.label}</span>
                  <span>0{cat.skills.length}</span>
                </div>
                <div className="genre-skills">
                  {cat.skills.map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="genre-skill-row"
                    >
                      <div className="genre-skill-top">
                        <span className="genre-code" style={{ color: cat.color }}>
                          {s.short}
                        </span>
                        <strong>{s.name}</strong>
                        <span className="genre-level">{s.level}</span>
                        <ArrowUpRight size={13} className="genre-arrow" />
                      </div>
                      <p>{s.summary}</p>
                      <small>Used in: {s.usedIn.join(' · ')}</small>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
