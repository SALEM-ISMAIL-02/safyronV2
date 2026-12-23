import * as THREE from 'three';

// Continuous value noise for the large landforms and smaller erosion channels.
function noise(x, z) {
    const i = Math.floor(x), j = Math.floor(z);
    const smooth = t => t * t * (3 - 2 * t);
    const u = smooth(x - i), v = smooth(z - j);
    function hash(a, b) {
        let n = Math.imul(a, 374761393) + Math.imul(b, 668265263);
        n = Math.imul(n ^ (n >>> 13), 1274126177);
        return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
    }
    const row = b => hash(i, b) * (1 - u) + hash(i + 1, b) * u;
    return row(j) * (1 - v) + row(j + 1) * v;
}

function gravel(random) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 512;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#f0e2ca';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 42000; i++) {
        const x = random() * 512, y = random() * 512;
        const size = 0.6 + 3.5 * random() ** 9;
        ctx.fillStyle = random() < 0.5 ? '#83634051' : '#ffffff88';
        ctx.fillRect(x, y, size, size * 0.7);
        if (size > 3) {
            ctx.fillStyle = '#75543e66';
            ctx.fillRect(x - 1, y + size * 0.7, size, 1);
        }
    }
    const map = new THREE.CanvasTexture(canvas);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(48, 48);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    return map;
}

// The installation stays on level grade. Beyond it, broad limestone shelves
// form a single distant ridge, broken by gullies and thin, harder bands of cap rock.
function elevation(x, z) {
    const r = Math.hypot(x, z);
    if (r < 58) return 0;
    const foothills = THREE.MathUtils.smoothstep(r, 58, 98);
    const fold = noise(x / 30, z / 30);
    const detail = noise(x / 6, z / 6);
    const radius = r + 26 * fold + 4 * detail;
    const belt = (center, width) => Math.exp(-(((radius - center) / width) ** 2));
    const mass = belt(225, 32) * 43;
    const shelf = mass * (0.18 + noise(x / 57, z / 57)) * (0.8 + fold * 0.35);
    return foothills * (fold * 4 + detail * 0.9 + Math.min(shelf, r * 0.23)
        + 5 * THREE.MathUtils.smoothstep(shelf, 13, 15) + 0.35 * Math.sin(shelf * 1.6) + detail ** 3 * 2.4);
}

export function buildDesert(scene, random, mobile) {
    const group = new THREE.Group();
    group.name = 'Dahar landscape';
    group.position.set(-24, 0, -22);
    scene.add(group);
    const steps = mobile ? 160 : 244;
    const terrain = new THREE.PlaneGeometry(528, 528, steps, steps);
    terrain.rotateX(-Math.PI / 2);
    const points = terrain.attributes.position;
    const colors = new Float32Array(points.count * 3);
    const sand = new THREE.Color(0xe6ceaa), clay = new THREE.Color(0xac774e);
    const stone = new THREE.Color(0x835f50), color = new THREE.Color();
    for (let i = 0; i < points.count; i++) {
        const x = points.getX(i), z = points.getZ(i), h = elevation(x, z);
        points.setY(i, h);
        const patches = noise(x / 9, z / 9) * 0.65 + noise(x / 3, z / 3) * 0.35;
        color.copy(sand).lerp(clay, patches ** 1.6).lerp(stone, THREE.MathUtils.smoothstep(h, 2, 14));
        if (h > 4) color.multiplyScalar(0.74 + 0.28 * Math.sin(h * 1.8) + random() * 0.38);
        color.toArray(colors, i * 3);
    }
    terrain.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    terrain.computeVertexNormals();
    const map = gravel(random);
    const ground = new THREE.Mesh(terrain, new THREE.MeshStandardMaterial({
        map, bumpMap: map, bumpScale: 0.04, roughness: 1, vertexColors: true, envMapIntensity: 0.16
    }));
    ground.receiveShadow = true;
    group.add(ground);

    // Clustered limestone chips and low tufts share two draw calls.
    const dummy = new THREE.Object3D();
    function scatter(bush, count) {
        const geo = bush ? new THREE.ConeGeometry(0.19, 1, 4) : new THREE.IcosahedronGeometry(1);
        if (bush) geo.translate(0, 0.45, 0);
        const pieces = bush ? 13 : 4;
        const mesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({
            roughness: 1, flatShading: true, envMapIntensity: 0.14
        }), count * pieces);
        let index = 0;
        for (let i = 0; i < count; i++) {
            const angle = random() * Math.PI * 2;
            const r = 9 + random() * (bush ? 109 : 75);
            const x = r * Math.cos(angle), z = r * Math.sin(angle);
            // Keep the containment areas, pipe corridor and pump skid clear.
            if (x > -42 && x < 33 && z > -26 && z < 24) continue;
            if (r < 52 && random() < 0.32) continue;
            const base = elevation(x, z);
            const size = (bush ? 0.26 + random() * 0.55 : 0.04 + random() ** 3 * 0.27)
                * (r > 52 ? 1.9 : 1);
            const tint = bush ? (random() < 0.6 ? 0x70733c : 0xac884a) : 0xd5b996;
            for (let k = 0; k < pieces; k++) {
                const s = size * (0.42 + random() * 0.7);
                const spread = bush ? size * 0.65 : size * 5;
                dummy.position.set(x + (random() - 0.5) * spread, base, z + (random() - 0.5) * spread);
                dummy.rotation.set(random() * 1.9 - 0.95, random() * 6.28, random() * 1.9 - 0.95, 'YXZ');
                dummy.scale.set(s, bush ? s : s * 0.56, s * 0.82);
                dummy.updateMatrix();
                mesh.setMatrixAt(index, dummy.matrix);
                mesh.setColorAt(index++, color.setHex(tint).multiplyScalar(0.48 + random() * 0.8));
            }
        }
        mesh.count = index;
        mesh.castShadow = mesh.receiveShadow = true;
        group.add(mesh);
    }
    scatter(false, mobile ? 550 : 1700);
    scatter(true, mobile ? 480 : 1450);
}
