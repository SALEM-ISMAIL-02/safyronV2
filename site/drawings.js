// Decorative line studies for the service and industry pages.
const tank = `<ellipse cx="120" cy="46" rx="58" ry="14"/>
    <path d="M62 46v63a58 14 0 0 0 116 0V46M62 67a58 14 0 0 0 116 0M62 88a58 14 0 0 0 116 0M82 57v62M92 59v62M82 69h10m-10 10h10m-10 10h10m-10 10h10m-10 10h10"/>
    <path d="M62 45V34a58 14 0 0 1 116 0v12M82 24v11m38-15v12m38-8v11"/>`;
const plant = `<path d="M30 120V65l44 19V65l44 19V65l44 19v36ZM46 71V36h14v42m-14-34h14M132 71V20h14v56m-14-48h14M43 97h20v11H43zM80 97h20v11H80zM117 97h20v11h-20zM174 120V68l16-15 16 15v52M174 76h32M20 120h200"/>`;
const tower = `<path d="M70 118V34a16 16 0 0 1 32 0v84M70 40h32M70 54h32M70 88h32M60 118h50M76 25v85m7-85v85M76 34h7m-7 12h7m-7 12h7m-7 12h7m-7 12h7m-7 12h7M130 118V60a24 24 0 0 1 48 0v58M130 68h48m-48 26h48M120 118h70"/>`;
const pipe = `<path d="M24 82h36V42h64V22h42v38h48v46h-60v16H78V96H24zM32 89h35V49h64V29h28v38h48v32h-60v16H85V89H67M40 78v21m5-21v21M108 38v15m5-15v15M180 56v15m5-15v15M110 111v15m5-15v15"/>`;
const drawings = {
    process: [tower, 'M18 74h52m32-8h16V24h36v12m24 44h42M40 66l18 16V66L40 82Z'],
    risk: [tank, 'M23 75a97 54 0 1 0 194 0a97 54 0 1 0-194 0M120 7v19m0 94v17M13 75h24m166 0h24'],
    fire: [tank, 'M26 118V42h36a58 14 0 0 0 116 0h36v76M38 48l-9 18m9-18 8 18m156-18-8 18m8-18 9 18M103 57l-6 15m6-15 6 15m29-15-6 15m6-15 6 15'],
    detection: [`<path d="M28 119h62M52 119V72h14v47M36 41h60v38H36zM26 48h10m-10 9h10m-10 9h10M96 47h12v26H96M44 49h32v21H44zM51 53v13m8-13v13m8-13v13"/>`, 'M110 52l90-32m-90 48 90 42M134 49q8 12 0 24m18-32q15 20 0 40m21-47q21 27 0 55'],
    piping: [pipe, 'M20 58h24V22h54M95 15l8 7-8 7M170 86h22V44h29M214 37l8 7-8 7'],
    civil: [`<path d="M32 116V42l88-22 88 22v74ZM24 44l96-32 96 32M42 116V55h156v61M56 55v61m128-61v61M26 122h188M84 116V84h72v32M92 92h56m-56 8h56m-56 8h56"/>`, 'M20 77h54V66h92v11h54M106 66v12m28-12v12'],
    oil: [`<path d="M47 70h146v14H47zM62 84v37m15-37v37m86-37v37m15-37v37M77 84l86 31V84l-86 31M56 70V45h40v25M63 54h24M108 70l11-55h7l11 55M116 30l16 18h-20l23 20M147 70V51h34v19M22 123q12-8 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0"/>`, 'M151 51V23l55 17h-55l40-6m15 6v22l-4 4'],
    storage: [tank, 'M22 118h22V84h18m116 0h20v34h20M44 99h-8l16 12H36l16-12h-8'],
    power: [`<path d="M24 120h192M40 120Q71 65 55 29h56Q95 65 126 120M55 33h56M49 103h68M140 120l34-98 34 98M154 80h40l-48 26h56l-48-26M162 58h24M145 45h58l-29-23zM136 67h76l-26-9M136 67l26-9"/>`, 'M75 61h17L80 77h13L70 98l6-15H65z'],
    chemical: [tower, 'M18 89h30V57h22m32-14h16v65h12m48-55h25v55h19M37 75h22'],
    industry: [plant, 'M27 120h189M181 89h18m-18 8h18m-18 8h18'],
    water: [`<ellipse cx="120" cy="70" rx="88" ry="32"/><ellipse cx="120" cy="70" rx="75" ry="24"/><path d="M32 70v20a88 32 0 0 0 176 0V70M110 70V27h20v43M110 27h20M93 70h54M36 60l74-25m20 0 74 25"/>`, 'M56 71q8-6 16 0t16 0m64 0q8-6 16 0t16 0M88 82q8-6 16 0t16 0t16 0t16 0']
};

export function drawing(id) {
    const [structure, highlight] = drawings[id];
    return `<svg class="drawing" viewBox="0 0 240 144" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
        <path opacity=".42" stroke-width="1" d="M8 20V8h12m200 0h12v12M8 124v12h12m200 0h12v-12"/>
        ${structure}<path class="drawing-accent" stroke-width="2.4" d="${highlight}"/>
    </svg>`;
}
