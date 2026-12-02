import { supabaseClient } from './supabaseClient.js';

class GameManager {
    constructor() {
        this.dialogueIndex = 0;
        this.selectedCharacter = null;
        
        this.characters = [
            { id: 'c1', name: 'ธนกฤต (กฤต)', role: 'ประธานชมรม', desc: 'สุขุม เรียนเก่ง เป็นผู้นำ' },
            { id: 'c2', name: 'ปาริมา (มีน)', role: 'รองประธานชมรม', desc: 'ใจเย็น ช่างสังเกต ใส่เสื้อกันหนาว' },
            { id: 'c3', name: 'ภาคิน (คิน)', role: 'เนิร์ดเรื่องลึกลับ', desc: 'ชอบค้นคว้า อธิบายทฤษฎีเก่ง' },
            { id: 'c4', name: 'ณิชาภัทร (นิน)', role: 'ดาวโรงเรียน', desc: 'เป็นมิตร มีเสน่ห์ รู้จักคนเยอะ' },
            { id: 'c5', name: 'ธาราลักษณ์ (ธาร)', role: 'แฝดคนพี่', desc: 'สุขุม รับผิดชอบ ดูแลน้องชาย' },
            { id: 'c6', name: 'ธารารักษ์ (ธารา)', role: 'แฝดคนน้อง', desc: 'ขี้เล่น ร่าเริง ชอบแกล้งพี่ชาย' },
            { id: 'c7', name: 'เมธาวี (มีนา)', role: 'นักเรียนใหม่', desc: 'เพิ่งย้ายมากลางเทอม ดูเป็นมิตร' }
        ];

        this.openingScript = [
            { speaker: "???", text: "ทุกคนเคยสงสัยไหม ทำไมเวลาอ่านนิยายสยองขวัญ ฟังเรื่องผี พอถึงช่วงที่ต้องนับจำนวนคน จำนวนคนในกลุ่มถึงเกินขึ้นมาโดยไม่มีใครสังเกต?" },
            { speaker: "???", text: "นั่นสิครับ ปกติแล้วตอนไปไหนมาไหน ทุกคนต้องจำเพื่อนที่ไปด้วยได้อยู่แล้วไหม หรือทุกคนในกลุ่มความจำเสื่อมชั่วขณะ เป็นโรคจำหน้าไม่ได้กันนะ อย่างพวกเรา 6 คนอยู่ด้วยกัน จะมีใครเกินมาได้ยังไงล่ะ" },
            { speaker: "???", text: "ก็เพราะที่เกินมาเป็นผีไง ผีอะ" },
            { speaker: "???", text: "พูดงั้นยิ่งแปลกนะ จะโผล่มานับเลขหลอกทำไม ใช้พลังจัดการทุกคนเลยก็จบ" },
            { speaker: "???", text: "ช่วงนั้นพลังอาจจะอ่อนก็ได้ แบบต้องโผล่มาใกล้มนุษย์ดูดพลังก่อนงี้ไง" },
            { speaker: "???", text: "พวกนายไม่รู้จักการสร้างฉากดึงดูดอารมณ์คนดูหรือไง ฉากนับเลขเค้าสร้างม้าบิ้วก่อนเข้าไคล์แม็กไง" },
            { speaker: "เรา", text: "นั่นสิ ปกติพวกเรื่องลี้ลับก็ต้องไม่มีตรรกะถึงจะเป็นเรื่องลี้ลับไง พวกเราหกคนมาเข้าเรื่องประชุมชมรมกันเถอะ" },
            { speaker: "???", text: "นี่ เดี๋ยวก่อนสิ... พวกเราอยู่กัน 7 คนไม่ใช่เหรอ?" }
        ];
    }

    init() {
        this.initEventListeners();
        this.renderCharacterGrid();
        this.showScreen('screen-menu');
    }

    initEventListeners() {
        document.getElementById('btn-new-game').addEventListener('click', () => {
            this.dialogueIndex = 0;
            document.getElementById('creepy-eyes').classList.add('hidden');
            this.showScreen('screen-opening');
            this.renderDialogue();
        });

        document.getElementById('btn-skip').addEventListener('click', () => {
            this.showScreen('screen-char-select');
        });

        // คลิกที่กล่องบทสนทนาเพื่อไปประโยคถัดไป
        document.getElementById('dialogue-box-vn').addEventListener('click', () => {
            this.advanceDialogue();
        });

        document.getElementById('btn-confirm-char').addEventListener('click', () => {
            if (this.selectedCharacter) {
                this.showScreen('screen-game');
                this.loadGameSession();
            }
        });
    }

    showScreen(screenId) {
        const screens = ['screen-menu', 'screen-opening', 'screen-char-select', 'screen-game'];
        screens.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                if (id === screenId) {
                    el.classList.remove('hidden');
                    el.style.display = 'flex';
                } else {
                    el.classList.add('hidden');
                    el.style.display = 'none';
                }
            }
        });
    }

    renderDialogue() {
        const speakerEl = document.getElementById('speaker-name');
        const textEl = document.getElementById('dialogue-text');

        if (this.dialogueIndex < this.openingScript.length) {
            const currentLine = this.openingScript[this.dialogueIndex];
            if (speakerEl) speakerEl.textContent = currentLine.speaker;
            if (textEl) textEl.textContent = currentLine.text;

            // ถ้าเป็นประโยคสุดท้าย ให้แสดงดวงตากะพริบจ้องมอง
            if (this.dialogueIndex === this.openingScript.length - 1) {
                document.getElementById('creepy-eyes').classList.remove('hidden');
            }
        }
    }

    advanceDialogue() {
        this.dialogueIndex++;
        if (this.dialogueIndex < this.openingScript.length) {
            this.renderDialogue();
        } else {
            // จบประโยคสุดท้าย เทียนดับแล้วตัดเข้าหน้าเลือกตัวละคร
            document.getElementById('creepy-eyes').classList.add('hidden');
            this.showScreen('screen-char-select');
        }
    }

    renderCharacterGrid() {
        const grid = document.getElementById('character-grid');
        if (!grid) return;
        grid.innerHTML = '';

        this.characters.forEach(char => {
            const card = document.createElement('div');
            card.className = 'char-card';
            card.innerHTML = `
                <h3>${char.name}</h3>
                <p><strong>${char.role}</strong></p>
                <p>${char.desc}</p>
            `;
            card.addEventListener('click', () => {
                document.querySelectorAll('.char-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.selectedCharacter = char;
                const confirmBtn = document.getElementById('btn-confirm-char');
                if (confirmBtn) confirmBtn.removeAttribute('disabled');
            });
            grid.appendChild(card);
        });
    }

    loadGameSession() {
        const display = document.getElementById('selected-char-display');
        const roleDisplay = document.getElementById('hud-player-role');
        
        if (display && this.selectedCharacter) {
            display.textContent = `คุณเล่นเป็น: ${this.selectedCharacter.name} (${this.selectedCharacter.role})`;
        }
        if (roleDisplay) {
            roleDisplay.textContent = `บทบาทลับ: กำลังสุ่ม...`;
        }
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.game = new GameManager();
    window.game.init();
});
