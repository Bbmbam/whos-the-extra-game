import { supabaseClient } from './supabaseClient.js';

class GameManager {
    constructor() {
        console.log("GameManager initializing...");
        this.currentState = 'MENU';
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
            { speaker: "??? — คนที่ 1", text: "ทุกคนเคยสงสัยไหม ทำไมเวลาอ่านนิยายสยองขวัญ หรือฟังเรื่องผี พอถึงช่วงที่ต้องนับจำนวนคน จำนวนคนในกลุ่มถึงเกินขึ้นมาโดยไม่มีใครสังเกต?" },
            { speaker: "??? — คนที่ 2", text: "นั่นสิครับ ปกติแล้วเวลาไปไหนมาไหน ทุกคนต้องจำเพื่อนที่ไปด้วยได้อยู่แล้วไหม หรือทุกคนในกลุ่มความจำเสื่อมชั่วขณะ เป็นโรคจำหน้าไม่ได้กันนะ อย่างพวกเรา 6 คนอยู่ด้วยกัน จะมีใครเกินมาได้ยังไงล่ะ" },
            { speaker: "??? — คนที่ 3", text: "ก็เพราะที่เกินมาเป็นผีไง ผีอะ" },
            { speaker: "??? — คนที่ 4", text: "พูดงั้นยิ่งแปลกนะ จะโผล่มานับเลขหลอกทำไม โผล่มาทำอย่างอื่นเลยไม่ดีกว่าเหรอ" },
            { speaker: "??? — คนที่ 5", text: "ช่วงนั้นพลังอาจจะอ่อนก็ได้ แบบต้องโผล่มาใกล้มนุษย์เพื่อดูดพลังก่อนงี้ไง" },
            { speaker: "??? — คนที่ 6", text: "ไม่รู้จักการสร้างฉากดึงดูดอารมณ์คนดูหรือไง ฉากแบบนี้พบได้บ่อยจะตาย" },
            { speaker: "ผู้เล่น", text: "นั่นสิ ปกติพวกเรื่องลี้ลับก็ต้องไม่มีตรรกะถึงจะเป็นเรื่องลี้ลับไง พวกเราหกคนมาเข้าเรื่องประชุมชมรมกันเถอะ" },
            { speaker: "??? — เสียงที่ไม่ทราบตำแหน่ง", text: "นี่ เดี๋ยวก่อนสิ... พวกเราอยู่กัน 7 คนไม่ใช่เหรอ?" }
        ];

        this.initEventListeners();
        this.renderCharacterGrid();
    }

    initEventListeners() {
        const btnNewGame = document.getElementById('btn-new-game');
        if (btnNewGame) {
            btnNewGame.addEventListener('click', () => {
                console.log("Clicked: เริ่มเกมใหม่");
                this.transitionTo('OPENING');
            });
        } else {
            console.error("Error: btn-new-game not found!");
        }

        const btnSkip = document.getElementById('btn-skip');
        if (btnSkip) {
            btnSkip.addEventListener('click', () => {
                console.log("Clicked: ข้ามฉากเปิด");
                this.transitionTo('CHAR_SELECT');
            });
        }

        const btnNext = document.getElementById('btn-next-dialogue');
        if (btnNext) {
            btnNext.addEventListener('click', () => {
                console.log("Clicked: สนทนาต่อ");
                this.advanceDialogue();
            });
        }

        const btnConfirm = document.getElementById('btn-confirm-char');
        if (btnConfirm) {
            btnConfirm.addEventListener('click', () => {
                if (this.selectedCharacter) {
                    console.log("Clicked: ยืนยันตัวละคร", this.selectedCharacter.name);
                    this.transitionTo('GAME');
                }
            });
        }
    }

    transitionTo(stateName) {
        console.log("Transitioning to state:", stateName);
        this.currentState = stateName;
        
        const screens = {
            'MENU': document.getElementById('screen-menu'),
            'OPENING': document.getElementById('screen-opening'),
            'CHAR_SELECT': document.getElementById('screen-char-select'),
            'GAME': document.getElementById('screen-game')
        };

        // ซ่อนทุกจอ
        Object.values(screens).forEach(screen => {
            if (screen) screen.classList.add('hidden');
        });

        // แสดงจอที่เลือก
        if (screens[stateName]) {
            screens[stateName].classList.remove('hidden');
        }

        if (stateName === 'OPENING') {
            this.dialogueIndex = 0;
            this.renderDialogue();
        }
    }

    renderDialogue() {
        const speakerEl = document.getElementById('speaker-name');
        const textEl = document.getElementById('dialogue-text');
        const nextBtn = document.getElementById('btn-next-dialogue');

        if (this.dialogueIndex < this.openingScript.length) {
            const currentLine = this.openingScript[this.dialogueIndex];
            if (speakerEl) speakerEl.textContent = currentLine.speaker;
            if (textEl) textEl.textContent = currentLine.text;
            
            if (this.dialogueIndex === this.openingScript.length - 1 && nextBtn) {
                nextBtn.textContent = "ความเงียบโรยตัว...";
            }
        }
    }

    advanceDialogue() {
        this.dialogueIndex++;
        if (this.dialogueIndex < this.openingScript.length) {
            this.renderDialogue();
        } else {
            this.transitionTo('CHAR_SELECT');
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

// รัน GameManager ทันทีเมื่อโหลดสคริปต์ (เนื่องจาก type="module" มีคุณสมบัติ defer ในตัว)
window.game = new GameManager();
