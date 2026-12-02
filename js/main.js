import { supabaseClient } from './supabaseClient.js';

class GameManager {
    constructor() {
        this.currentState = 'TITLE';
        this.dialogueIndex = 0;
        
        // บทสนทนาเปิดเรื่องตาม Master Script
        this.openingScript = [
            { speaker: "??? — คนที่ 1", text: "ทุกคนเคยสงสัยไหม ทำไมเวลาอ่านนิยายสยองขวัญ หรือฟังเรื่องผี พอถึงช่วงที่ต้องนับจำนวนคน จำนวนคนในกลุ่มถึงเกินขึ้นมาโดยไม่มีใครสังเกต?" },
            { speaker: "??? — คนที่ 2", text: "นั่นสิครับ ปกติแล้วเวลาไปไหนมาไหน ทุกคนต้องจำเพื่อนที่ไปด้วยได้อยู่แล้วไหม หรือทุกคนในกลุ่มความจำเสื่อมชั่วขณะ เป็นโรคจำหน้าไม่ได้กันนะ อย่างพวกเรา 6 คนอยู่ด้วยกัน จะมีใครเกินมาได้ยังไงล่ะ" },
            { speaker: "??? — คนที่ 3", text: "ก็เพราะที่เกินมาเป็นผีไง ผีอะ" },
            { speaker: "??? — คนที่ 4", text: "พูดงั้นยิ่งแปลกนะ จะโผล่มานับเลขหลอกทำไม โผล่มาทำอย่างอื่นเลยไม่ดีกว่าเหรอ" },
            { speaker: "??? — คนที่ 5", text: "ช่วงนั้นพลังอาจจะอ่อนก็ได้ แบบต้องโผล่มาใกล้มนุษย์เพื่อดูดพลังก่อนงี้ไง" },
            { speaker: "??? — คนที่ 6", text: "ไม่รู้จักการสร้างฉากดึงดูดอารมณ์คนดูหรือไง ฉากแบบนี้พบได้บ่อยจะตาย" },
            { speaker: "ผู้เล่น", text: "นั่นสิ ปกติพวกเรื่องลี้ลับก็ต้องไม่มีตรรกะถึงจะเป็นเรื่องลี้ลับไง พวกเราหกคนมาเข้าเรื่องประชุมชมรมกันเถอะ" },
            { speaker: "??? — เสียงที่ไม่ทราบตำแหน่ง", text: "นี่ เดี๋ยوق่อนสิ... พวกเราอยู่กัน 7 คนไม่ใช่เหรอ?" }
        ];

        this.initEventListeners();
    }

    initEventListeners() {
        const startBtn = document.getElementById('btn-start');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                this.transitionTo('OPENING');
            });
        }

        const nextBtn = document.getElementById('btn-next-dialogue');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                this.advanceDialogue();
            });
        }
    }

    transitionTo(stateName) {
        this.currentState = stateName;
        const titleScreen = document.getElementById('screen-title');
        const openingScreen = document.getElementById('screen-opening');
        const gameScreen = document.getElementById('screen-game');

        // ซ่อนทุกหน้าจอ
        titleScreen.classList.add('hidden');
        openingScreen.classList.add('hidden');
        gameScreen.classList.add('hidden');

        if (stateName === 'TITLE') {
            titleScreen.classList.remove('hidden');
        } else if (stateName === 'OPENING') {
            openingScreen.classList.remove('hidden');
            this.renderDialogue();
        } else if (stateName === 'GAME') {
            gameScreen.classList.remove('hidden');
            this.loadGameSession();
        }
    }

    renderDialogue() {
        const speakerEl = document.getElementById('speaker-name');
        const textEl = document.getElementById('dialogue-text');
        const nextBtn = document.getElementById('btn-next-dialogue');

        if (this.dialogueIndex < this.openingScript.length) {
            const currentLine = this.openingScript[this.dialogueIndex];
            speakerEl.textContent = currentLine.speaker;
            textEl.textContent = currentLine.text;
            
            if (this.dialogueIndex === this.openingScript.length - 1) {
                nextBtn.textContent = "ความเงียบโรยตัว...";
            }
        }
    }

    advanceDialogue() {
        this.dialogueIndex++;
        if (this.dialogueIndex < this.openingScript.length) {
            this.renderDialogue();
        } else {
            // จบฉากเปิดเรื่อง: เอฟเฟกต์เทียนดับและเข้าสู่หน้าจอเกมหลัก
            const dialogueBox = document.getElementById('dialogue-box');
            dialogueBox.style.borderColor = '#d32f2f';
            dialogueBox.innerHTML = `<h3 style="color:#d32f2f; text-align:center;">*เทียนดับลง ความมืดปกคลุมห้องชมรม*</h3>`;
            
            setTimeout(() => {
                this.transitionTo('GAME');
            }, 2500);
        }
    }

    async loadGameSession() {
        const contentDiv = document.getElementById('game-content');
        contentDiv.innerHTML = `<h2>WHO'S THE EXTRA?</h2><p>ระบบพร้อมแล้ว! ขั้นตอนถัดไปคือการสร้างหน้าจอเลือกตัวละครทั้ง 7 คน</p>`;
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.game = new GameManager();
});
