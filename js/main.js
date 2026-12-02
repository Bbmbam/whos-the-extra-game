import { supabaseClient } from './supabaseClient.js';

class GameManager {
    constructor() {
        this.currentState = 'TITLE';
        this.playerData = {
            energy: 100,
            time: '16:00',
            secretRole: null,
            selectedCharacter: null
        };
        this.initEventListeners();
    }

    initEventListeners() {
        const startBtn = document.getElementById('btn-start');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                this.transitionTo('GAME');
            });
        }
    }

    transitionTo(stateName) {
        this.currentState = stateName;
        const titleScreen = document.getElementById('screen-title');
        const gameScreen = document.getElementById('screen-game');

        if (stateName === 'GAME') {
            titleScreen.classList.add('hidden');
            gameScreen.classList.remove('hidden');
            this.loadGameSession();
        } else {
            titleScreen.classList.remove('hidden');
            gameScreen.classList.add('hidden');
        }
    }

    async loadGameSession() {
        const contentDiv = document.getElementById('game-content');
        contentDiv.innerHTML = `<h2>เข้าสู่ห้องชมรมเรื่องลึกลับ...</h2><p>กำลังเตรียมข้อมูลตัวแปรประจำรอบ</p>`;
        
        // ตัวอย่างการเตรียมรับข้อมูลจาก Supabase ในอนาคต
        if (supabaseClient) {
            // สามารถดึงข้อมูล Master Story Bible หรือ Seed ประจำรอบจาก Supabase ได้ที่นี่
        }
    }
}

// เริ่มต้นรันเกมเมื่อโหลดหน้าเว็บเสร็จ
window.addEventListener('DOMContentLoaded', () => {
    window.game = new GameManager();
});
