<?php
$html = <<<'HTML'
<style id="upro-modern-styles">
  .profile-modal * {
    box-sizing: border-box !important;
    -webkit-tap-highlight-color: transparent;
  }
  .profile-modal {
    padding-bottom: 90px;
    width: min(430px, 100%) !important;
    max-height: 96vh !important;
    max-height: 96dvh !important;
    overflow-y: auto !important;
    overflow-x: hidden !important;
    background: #fff !important;
    border-radius: 26px !important;
    box-shadow: 0 34px 90px rgba(0, 0, 0, .48) !important;
    position: relative !important;
    scrollbar-width: thin;
    scrollbar-color: #8b5cf6 transparent;
    overscroll-behavior: contain;
    margin: 0 auto;
    font-family: "Tajawal", Arial, sans-serif !important;
    color: #121a2c !important;
    direction: rtl !important;
  }
  .profile-modal button {
    font-family: inherit !important;
    cursor: pointer !important;
    user-select: none !important;
    touch-action: manipulation !important;
  }
  .profile-topbar {
    height: 48px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    position: sticky !important;
    top: 0 !important;
    z-index: 30 !important;
    background: rgba(255, 255, 255, .95) !important;
    backdrop-filter: blur(16px) !important;
    border-radius: 26px 26px 0 0 !important;
    border-bottom: 1px solid #f1f3f8 !important;
  }
  .profile-topbar h1 {
    font-size: 14px !important;
    font-weight: 900 !important;
    color: #27324a !important;
    margin: 0 !important;
  }
  .top-btn {
    position: absolute !important;
    width: 28px !important;
    height: 28px !important;
    border: none !important;
    border-radius: 50% !important;
    background: #f3f6fb !important;
    color: #7b8498 !important;
    display: grid !important;
    place-items: center !important;
    font-weight: 900 !important;
    transition: transform .16s ease, box-shadow .16s ease, background .16s ease !important;
  }
  .top-btn.close {
    left: 14px !important;
    color: #f59e0b !important;
    background: #fff7e8 !important;
  }
  .top-btn.more {
    right: 14px !important;
  }
  .profile-modal .cover {
    height: 178px !important;
    position: relative !important;
    overflow: hidden !important;
    background: #e2e8f0 !important;
  }
  .cover-action {
    position: absolute !important;
    top: 14px !important;
    width: 31px !important;
    height: 31px !important;
    border: none !important;
    border-radius: 50% !important;
    background: rgba(15, 23, 42, .42) !important;
    color: #fff !important;
    display: grid !important;
    place-items: center !important;
    font-size: 18px !important;
    font-weight: 900 !important;
    backdrop-filter: blur(8px) !important;
    transition: transform .16s ease, background .16s ease, box-shadow .16s ease !important;
    z-index: 10 !important;
  }
  .cover-action.right {
    right: 16px !important;
  }
  .cover-action.left {
    left: 16px !important;
  }
  .online-pill {
    position: absolute !important;
    right: 20px !important;
    bottom: 26px !important;
    background: rgba(15, 23, 42, .50) !important;
    border: 1px solid rgba(255, 255, 255, .25) !important;
    color: #fff !important;
    border-radius: 999px !important;
    padding: 7px 14px !important;
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    backdrop-filter: blur(10px) !important;
    z-index: 10 !important;
  }
  .online-dot {
    background: transparent !important;
    border-radius: 50% !important;
    box-shadow: none !important;
  }
  .identity-panel {
    position: relative !important;
    margin-top: -34px !important;
    background: #fff !important;
    border-radius: 28px 28px 0 0 !important;
    padding: 9px 24px 18px !important;
    min-height: 178px !important;
    z-index: 10 !important;
  }
  .avatar-wrap {
    position: absolute !important;
    top: -70px !important;
    right: 24px !important; /* Fixed RTL orientation */
    left: auto !important;
    width: 124px !important;
    height: 124px !important;
    border-radius: 50% !important;
    padding: 5px !important;
    background: conic-gradient(#7c3aed, #ec4899, #fbbf24, #7c3aed) !important;
    box-shadow: 0 14px 32px rgba(124, 58, 237, .36) !important;
    z-index: 20 !important;
  }
  .profile-modal .avatar {
    width: 100% !important;
    height: 100% !important;
    border-radius: 50% !important;
    border: 5px solid #fff !important;
    display: block !important;
    background-size: cover !important;
    background-position: center !important;
    background-color: #f1f5f9 !important;
  }
  .avatar-status {
    position: absolute !important;
    right: 9px !important;
    bottom: 14px !important;
    width: 23px !important;
    height: 23px !important;
    background: #fff !important;
    border: 4px solid #fff !important;
    border-radius: 50% !important;
  }
  .user-info {
    padding-right: 142px !important; /* Fixed RTL padding */
    padding-left: 0 !important;
    text-align: right !important; /* Fixed RTL alignment */
    display: flex !important;
    flex-direction: column !important;
    align-items: flex-start !important;
    min-height: 33px !important;
  }
  .name-row {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    justify-content: flex-start !important; /* Starts from right in RTL */
    flex-direction: row !important;
    flex-wrap: wrap !important;
  }
  .name-row h2 {
    font-size: 31px !important;
    font-weight: 900 !important;
    line-height: 1 !important;
    color: #121a2c !important; /* Enforced dark color so it doesn't disappear */
    letter-spacing: -.4px !important;
    margin: 0 !important;
    text-shadow: 0 1px 2px rgba(255,255,255,0.8) !important; /* Ensures it's visible even if overriden */
  }
  .verified {
    width: 23px !important;
    height: 23px !important;
    border-radius: 50% !important;
    background: linear-gradient(135deg, #7c3aed, #8b5cf6) !important;
    color: #fff !important;
    display: grid !important;
    place-items: center !important;
    font-size: 14px !important;
    font-weight: 900 !important;
    box-shadow: 0 7px 18px rgba(124, 58, 237, .34) !important;
    flex: 0 0 auto !important;
  }
  .rank-badge {
    background: linear-gradient(135deg, #9a5a22, #c47a38, #8b4513) !important;
    color: #fff !important;
    border-radius: 9px !important;
    padding: 8px 14px !important;
    font-size: 15px !important;
    font-weight: 900 !important;
    display: flex !important;
    align-items: center !important;
    gap: 7px !important;
    white-space: nowrap !important;
    transition: transform .16s ease, filter .16s ease !important;
  }
  .u-msg {
    font-size: 13px !important;
    color: #6b758b !important;
    font-weight: 800 !important;
    margin-top: 8px !important;
  }
  .exp-row {
    display: flex !important;
    align-items: center !important;
    gap: 6px !important;
    margin-top: 11px !important;
    font-size: 13px !important;
    font-weight: 900 !important;
    color: #778198 !important;
  }
  .stars {
    direction: ltr !important;
    color: #d7dce7 !important;
    letter-spacing: 1px !important;
    font-size: 14px !important;
  }
  .stars .active {
    color: #f59e0b !important;
  }
  .main-stats {
    display: grid !important;
    grid-template-columns: 1fr 1.12fr 1fr !important;
    gap: 12px !important;
    padding: 0 22px 12px !important;
    width: 100% !important;
  }
  .stat-card {
    min-height: 92px !important;
    border: 1px solid #edf0f7 !important;
    border-radius: 18px !important;
    background: #fff !important;
    box-shadow: 0 10px 22px rgba(20, 28, 45, .055) !important;
    display: flex !important;
    flex-direction: row !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 10px !important;
    transition: transform .16s ease, box-shadow .16s ease, filter .16s ease !important;
  }
  .stat-card:hover,
  .achievement-card:hover,
  .highest-rank:hover {
    transform: translateY(-2px) !important;
    box-shadow: 0 16px 28px rgba(20, 28, 45, .09) !important;
  }
  .stat-icon {
    width: 48px !important;
    height: 48px !important;
    border-radius: 50% !important;
    display: grid !important;
    place-items: center !important;
    font-size: 24px !important;
    background: #eef4ff !important;
    flex: 0 0 auto !important;
    color: #2f80ed !important;
  }
  .stat-data {
    text-align: right !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: flex-start !important;
  }
  .stat-data strong {
    display: block !important;
    font-size: 25px !important;
    font-weight: 900 !important;
    line-height: 1 !important;
    color: inherit !important;
  }
  .stat-data span {
    font-size: 13px !important;
    color: #667085 !important;
    font-weight: 800 !important;
    display: block !important;
  }
  .stat-card.points {
    background: linear-gradient(135deg, #7c3aed, #5b21b6) !important;
    color: #fff !important;
    box-shadow: 0 16px 30px rgba(124, 58, 237, .34) !important;
  }
  .stat-card.points .stat-icon {
    background: rgba(255, 255, 255, .13) !important;
    color: #ffd84d !important;
    border: 1px solid rgba(255, 255, 255, .25) !important;
  }
  .stat-card.points .stat-data span {
    color: #eee7ff !important;
  }
  .mini-stats {
    display: grid !important;
    grid-template-columns: repeat(4, 1fr) !important;
    gap: 8px !important;
    padding: 0 22px 14px !important;
  }
  .mini-stat {
    height: 58px !important;
    border: 1px solid #edf0f7 !important;
    border-radius: 12px !important;
    background: #fff !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 4px !important;
    font-size: 11px !important;
    color: #6f7a90 !important;
    font-weight: 900 !important;
    box-shadow: 0 8px 18px rgba(20, 28, 45, .035) !important;
    text-align: center !important;
    transition: transform .16s ease, box-shadow .16s ease !important;
  }
  .mini-stat b {
    font-size: 11px !important;
    color: #7c3aed !important;
    display: inline !important;
    font-weight: bold !important;
  }
  .mini-stat b.red {
    color: #ef4444 !important;
  }
  .mini-stat b.gold {
    color: #f59e0b !important;
  }
  .rank-box {
    margin: 0 22px 12px !important;
    border: 1px solid #edf0f7 !important;
    border-radius: 18px !important;
    background: linear-gradient(180deg, #fff, #fcfbff) !important;
    box-shadow: 0 10px 24px rgba(20, 28, 45, .055) !important;
    display: grid !important;
    grid-template-columns: 104px 1fr !important;
    gap: 14px !important;
    padding: 15px !important;
  }
  .rank-visual {
    border-radius: 16px !important;
    background: linear-gradient(180deg, #f6f1ff, #fff) !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    min-height: 116px !important;
  }
  .rank-visual .big-medal {
    font-size: 62px !important;
    filter: drop-shadow(0 8px 10px rgba(124, 58, 237, .25)) !important;
  }
  .rank-visual span {
    margin-top: 6px !important;
    background: linear-gradient(135deg, #a16207, #d97706) !important;
    color: #fff !important;
    padding: 5px 16px !important;
    border-radius: 999px !important;
    font-size: 13px !important;
    font-weight: 900 !important;
  }
  .rank-content h3 {
    font-size: 17px !important;
    font-weight: 900 !important;
    margin-bottom: 10px !important;
    margin-top: 0 !important;
  }
  .rank-meta {
    display: flex !important;
    justify-content: space-between !important;
    align-items: center !important;
    color: #667085 !important;
    font-size: 12px !important;
    font-weight: 900 !important;
    margin-bottom: 9px !important;
    gap: 8px !important;
  }
  .percent {
    background: #ede9fe !important;
    color: #7c3aed !important;
    padding: 5px 9px !important;
    border-radius: 999px !important;
    flex: 0 0 auto !important;
  }
  .progress {
    height: 8px !important;
    background: #edf0f7 !important;
    border-radius: 999px !important;
    overflow: hidden !important;
    margin-bottom: 10px !important;
  }
  .progress span {
    display: block !important;
    height: 100% !important;
    width: 50%;
    border-radius: 999px !important;
    background: linear-gradient(90deg, #7c3aed, #ec4899, #f59e0b) !important;
  }
  .rank-note {
    font-size: 12px !important;
    color: #667085 !important;
    font-weight: 900 !important;
    line-height: 1.5 !important;
    margin: 0 !important;
  }
  .rank-note b {
    color: #7c3aed !important;
    display: inline !important;
  }
  .friend, .profile-views {
    margin: 0 22px 12px !important;
    height: 38px !important;
    border: 1px solid #dfe4f2 !important;
    background: #fbfaff !important;
    border-radius: 12px !important;
    color: #6d28d9 !important;
    font-size: 12px !important;
    font-weight: 900 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 6px !important;
    position: relative !important;
  }
  .view-count {
    background: #e9e7ff !important;
    color: #6d28d9 !important;
    border-radius: 50% !important;
    width: 20px !important;
    height: 20px !important;
    display: grid !important;
    place-items: center !important;
    font-size: 10px !important;
  }
  .notify-dot {
    position: absolute !important;
    left: -6px !important;
    top: -7px !important;
    background: #ef476f !important;
    color: #fff !important;
    border-radius: 50% !important;
    width: 18px !important;
    height: 18px !important;
    display: grid !important;
    place-items: center !important;
    font-size: 10px !important;
    font-weight: 900 !important;
  }
  .section-title {
    padding: 0 26px !important;
    margin: 16px 0 10px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    font-size: 16px !important;
    font-weight: 900 !important;
  }
  .section-title a {
    font-size: 13px !important;
    color: #7c3aed !important;
    text-decoration: none !important;
    font-weight: 900 !important;
  }
  .title-side {
    display: flex !important;
    align-items: center !important;
    gap: 5px !important;
  }
  .purple-dot {
    width: 7px !important;
    height: 7px !important;
    border-radius: 50% !important;
    background: #7c3aed !important;
  }
  .achievements {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 10px !important;
    padding: 0 22px 12px !important;
  }
  .achievement-card {
    min-height: 92px !important;
    border: 1px solid #edf0f7 !important;
    border-radius: 15px !important;
    background: #fff !important;
    box-shadow: 0 10px 20px rgba(20, 28, 45, .045) !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    justify-content: center !important;
    text-align: center !important;
    gap: 5px !important;
    position: relative !important;
    transition: transform .16s ease, box-shadow .16s ease, filter .16s ease !important;
  }
  .ach-icon {
    width: 46px !important;
    height: 46px !important;
    border-radius: 50% !important;
    display: grid !important;
    place-items: center !important;
    font-size: 21px !important;
    background: linear-gradient(135deg, #7c3aed, #5b21b6) !important;
    color: #fff !important;
    box-shadow: 0 8px 18px rgba(124, 58, 237, .22) !important;
  }
  .achievement-card:nth-child(2) .ach-icon {
    background: linear-gradient(135deg, #2563eb, #38bdf8) !important;
    color: #fff !important;
    box-shadow: 0 8px 18px rgba(37, 99, 235, .22) !important;
  }
  .achievement-card:nth-child(3) .ach-icon {
    background: linear-gradient(135deg, #10b981, #059669) !important;
    color: #fff !important;
    box-shadow: 0 8px 18px rgba(16, 185, 129, .22) !important;
  }
  .achievement-card h4 {
    font-size: 12px !important;
    font-weight: 900 !important;
    margin: 0 !important;
  }
  .achievement-card p {
    font-size: 10px !important;
    color: #7b8497 !important;
    font-weight: 800 !important;
    margin: 0 !important;
  }
  .ach-bubble {
    position: absolute !important;
    top: 8px !important;
    left: 10px !important;
    background: #fff0f6 !important;
    color: #ef476f !important;
    padding: 2px 6px !important;
    border-radius: 999px !important;
    font-size: 10px !important;
    font-weight: 900 !important;
  }
  .achievement-card:nth-child(2) .ach-bubble {
    background: #eff6ff !important;
    color: #2563eb !important;
  }
  .achievement-card:nth-child(3) .ach-bubble {
    background: #ecfdf5 !important;
    color: #059669 !important;
  }
  .badges-row {
    margin: 0 22px 14px !important;
    height: 58px !important;
    border: 1px solid #edf0f7 !important;
    background: #fbfcff !important;
    border-radius: 14px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: flex-start !important; /* Start from right in RTL */
    gap: 12px !important;
    padding: 8px 14px !important;
    overflow: hidden !important;
  }
  .badge-hex {
    width: 38px !important;
    height: 38px !important;
    clip-path: polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0 50%) !important;
    display: grid !important;
    place-items: center !important;
    color: #fff !important;
    font-size: 17px !important;
    background: linear-gradient(135deg, #7c3aed, #5b21b6) !important;
    box-shadow: 0 6px 14px rgba(124, 58, 237, .22) !important;
    flex: 0 0 auto !important;
    transition: transform .16s ease, filter .16s ease !important;
  }
  .badge-hex.add {
    clip-path: none !important;
    border: 2px dashed #dbe2ee !important;
    background: #fff !important;
    color: #cbd5e1 !important;
    box-shadow: none !important;
    border-radius: 10px !important;
  }
  .highest-rank {
    margin: 0 22px 14px !important;
    padding: 12px 14px !important;
    border: 1px solid #edf0f7 !important;
    border-radius: 16px !important;
    background: linear-gradient(135deg, #fff, #fbfaff) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    box-shadow: 0 10px 24px rgba(20, 28, 45, .055) !important;
    transition: transform .16s ease, box-shadow .16s ease !important;
  }
  .highest-info {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
  }
  .highest-medal {
    width: 54px !important;
    height: 54px !important;
    border-radius: 18px !important;
    display: grid !important;
    place-items: center !important;
    font-size: 32px !important;
    background: linear-gradient(135deg, #fff7ed, #fef3c7) !important;
    box-shadow: inset 0 0 0 1px #fed7aa !important;
  }
  .highest-info h4 {
    font-size: 16px !important;
    font-weight: 900 !important;
    margin: 0 !important;
  }
  .highest-info p {
    font-size: 11px !important;
    color: #667085 !important;
    font-weight: 800 !important;
    margin: 0 !important;
  }
  .highest-title {
    font-size: 13px !important;
    font-weight: 900 !important;
    color: #121a2c !important;
    display: flex !important;
    align-items: center !important;
    gap: 5px !important;
    text-align: left !important;
  }
  .footer-actions {
    width: 100% !important;
    background: rgba(255, 255, 255, .96) !important;
    backdrop-filter: blur(14px) !important;
    display: grid !important;
    grid-template-columns: 1.3fr 1fr 1.3fr !important; /* EXACTLY 3 COLUMNS for 3 buttons */
    gap: 8px !important;
    padding: 10px 14px calc(14px + env(safe-area-inset-bottom)) !important;
    border-top: 1px solid #f1f3f8 !important;
    z-index: 999 !important;
  }
  .action-btn {
    height: 42px !important;
    border: 1px solid #edf0f7 !important;
    border-radius: 12px !important;
    background: #fff !important;
    color: #4b5565 !important;
    font-family: inherit !important;
    font-weight: 900 !important;
    font-size: 12px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    gap: 5px !important;
    transition: transform .14s ease, box-shadow .14s ease, background .14s ease, color .14s ease, filter .14s ease !important;
  }
  .action-btn.primary {
    background: linear-gradient(135deg, #8b5cf6, #5b21b6) !important;
    color: #fff !important;
    box-shadow: 0 12px 24px rgba(124, 58, 237, .32) !important;
  }
  .action-btn.gift {
    color: #e11d48 !important;
    border-color: #ffe4e6 !important;
    background: #fff8f9 !important;
  }
  .action-btn:hover,
  .top-btn:hover,
  .cover-action:hover,
  .badge-hex:hover,
  .mini-stat:hover,
  .rank-badge:hover {
    transform: translateY(-2px) !important;
    filter: brightness(1.03) !important;
  }
  .action-btn:active,
  .top-btn:active,
  .cover-action:active,
  .stat-card:active,
  .mini-stat:active,
  .achievement-card:active,
  .badge-hex:active,
  .highest-rank:active,
  .rank-badge:active {
    transform: scale(.94) !important;
    filter: brightness(.96) !important;
  }
  .action-btn:focus-visible,
  .top-btn:focus-visible,
  .cover-action:focus-visible {
    outline: 3px solid rgba(124, 58, 237, .25) !important;
    outline-offset: 2px !important;
  }
  @media(max-width:480px) {
    .profile-modal {
      width: 100% !important;
      height: 100dvh !important;
      max-height: none !important;
      border-radius: 0 !important;
      box-shadow: none !important;
    }
    .profile-topbar {
      height: 38px !important;
      border-radius: 0 !important;
    }
    .profile-topbar h1 {
      font-size: 11px !important;
    }
    .top-btn {
      width: 22px !important;
      height: 22px !important;
      font-size: 11px !important;
    }
    .top-btn.close {
      left: 10px !important;
    }
    .top-btn.more {
      right: 10px !important;
    }
    .profile-modal .cover {
      height: 138px !important;
    }
    .cover-action {
      width: 24px !important;
      height: 24px !important;
      top: 12px !important;
      font-size: 14px !important;
    }
    .cover-action.right {
      right: 10px !important;
    }
    .cover-action.left {
      left: 10px !important;
    }
    .online-pill {
      right: 10px !important;
      bottom: 12px !important;
      border-radius: 3px !important;
      padding: 5px 8px !important;
      font-size: 10px !important;
      gap: 5px !important;
    }
    .identity-panel {
      margin-top: 0 !important;
      border-radius: 0 !important;
      padding: 9px 12px 12px !important;
      min-height: 132px !important;
    }
    .avatar-wrap {
      width: 82px !important;
      height: 82px !important;
      top: -48px !important;
      right: 20px !important; /* Fixed RTL */
      left: auto !important;
      padding: 3px !important;
    }
    .profile-modal .avatar {
      border-width: 3px !important;
    }
    .avatar-status {
      width: 17px !important;
      height: 17px !important;
      right: 4px !important;
      bottom: 8px !important;
      border-width: 3px !important;
    }
    .user-info {
      padding-right: 96px !important; /* Fixed RTL */
      padding-left: 0 !important;
      min-height: 33px !important;
    }
    .name-row {
      gap: 5px !important;
    }
    .name-row h2 {
      font-size: 20px !important;
    }
    .verified {
      width: 13px !important;
      height: 13px !important;
      font-size: 8px !important;
    }
    .rank-badge {
      padding: 5px 9px !important;
      font-size: 10px !important;
      border-radius: 999px !important;
    }
    .u-msg {
      display: none !important;
    }
    .exp-row {
      margin-top: 8px !important;
      font-size: 10px !important;
    }
    .stars {
      font-size: 11px !important;
    }
    .main-stats {
      grid-template-columns: 1fr 1.12fr 1fr !important;
      gap: 8px !important;
      padding: 0 12px 8px !important;
    }
    .stat-card {
      min-height: 74px !important;
      flex-direction: column !important;
      gap: 4px !important;
      border-radius: 11px !important;
    }
    .stat-icon {
      width: 30px !important;
      height: 30px !important;
      font-size: 15px !important;
    }
    .stat-data {
      text-align: center !important;
      align-items: center !important;
    }
    .stat-data strong {
      font-size: 14px !important;
    }
    .stat-data span {
      font-size: 10px !important;
    }
    .mini-stats {
      padding: 0 12px 10px !important;
      gap: 7px !important;
    }
    .mini-stat {
      height: 54px !important;
      border-radius: 8px !important;
      font-size: 9px !important;
    }
    .rank-box {
      margin: 0 12px 10px !important;
      display: block !important;
      padding: 8px !important;
      border-radius: 0 !important;
    }
    .rank-visual {
      display: none !important;
    }
    .rank-content h3 {
      font-size: 11px !important;
      margin-bottom: 6px !important;
    }
    .rank-meta {
      font-size: 9px !important;
      margin-bottom: 6px !important;
    }
    .percent {
      padding: 3px 7px !important;
      font-size: 9px !important;
    }
    .progress {
      height: 5px !important;
      margin-bottom: 6px !important;
    }
    .rank-note {
      font-size: 9px !important;
      display: flex !important;
      justify-content: space-between !important;
      gap: 8px !important;
    }
    .friend, .profile-views {
      margin: 0 12px 10px !important;
      height: 31px !important;
      border-radius: 0 !important;
      font-size: 10px !important;
    }
    .view-count {
      width: 18px !important;
      height: 18px !important;
      font-size: 9px !important;
    }
    .notify-dot {
      width: 16px !important;
      height: 16px !important;
      left: -7px !important;
      top: -7px !important;
      font-size: 9px !important;
    }
    .section-title {
      padding: 0 15px !important;
      margin: 9px 0 7px !important;
      font-size: 11px !important;
    }
    .section-title a {
      display: none !important;
    }
    .achievements {
      padding: 0 12px 12px !important;
      gap: 8px !important;
    }
    .achievement-card {
      min-height: 70px !important;
      border-radius: 8px !important;
    }
    .ach-icon {
      width: 30px !important;
      height: 30px !important;
      font-size: 13px !important;
    }
    .achievement-card h4 {
      font-size: 10px !important;
    }
    .achievement-card p {
      display: none !important;
    }
    .ach-bubble {
      top: 6px !important;
      left: 7px !important;
      padding: 1px 5px !important;
      font-size: 9px !important;
    }
    .badges-row {
      margin: 0 12px 12px !important;
      height: 48px !important;
      border-radius: 0 !important;
      gap: 9px !important;
      overflow-x: auto !important;
    }
    .badge-hex {
      width: 28px !important;
      height: 28px !important;
      font-size: 12px !important;
    }
    .highest-rank {
      display: none !important;
    }
    .footer-actions {
      grid-template-columns: repeat(3, 1fr) !important; /* EXACTLY 3 COLUMNS */
      gap: 0 !important;
      padding: 0 12px calc(7px + env(safe-area-inset-bottom)) !important;
      border-radius: 0 !important;
    }
    .action-btn {
      height: 39px !important;
      border-radius: 0 !important;
      flex-direction: column !important;
      font-size: 11px !important;
    }
    .action-btn.primary {
      background: #fff !important;
      color: #6d28d9 !important;
      box-shadow: none !important;
    }
    .action-btn.gift {
      color: #ef4444 !important;
      background: #fff !important;
    }
  }
  @media(max-width:340px) {
    .avatar-wrap {
      width: 76px !important;
      height: 76px !important;
      right: 14px !important; /* Fixed RTL */
      left: auto !important;
    }
    .user-info {
      padding-right: 86px !important; /* Fixed RTL */
      padding-left: 0 !important;
    }
    .name-row h2 {
      font-size: 18px !important;
    }
    .rank-badge {
      font-size: 9px !important;
      padding: 4px 7px !important;
    }
    .main-stats,
    .mini-stats,
    .achievements {
      gap: 5px !important;
    }
  }
</style>
<main class="notadmin profile-modal" dir="rtl">
    <header class="profile-topbar">
      <button class="top-btn more">●</button>
      <h1>ملف المستخدم</h1>
      <button class="top-btn close" onclick="layer.closeAll()">×</button>
    </header>

    <section class="cover">
      <img class="upro-public-cover-image" style="position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;" src="pic.png">
      <div style="position:absolute;top:0;left:0;width:100%;height:100%;background:linear-gradient(to bottom, rgba(0, 0, 0, .05), rgba(0, 0, 0, .52));pointer-events:none;"></div>
      <button class="cover-action right">…</button>
      <button class="cover-action left">×</button>
      <div class="online-pill"><span class="user-st">متصل الآن</span> <i class="stat-s online-dot fa fa-circle" style="font-size:11px;filter:drop-shadow(0 0 4px currentColor);"></i></div>
    </section>

    <section class="identity-panel">
      <div class="avatar-wrap">
        <div class="avatar u-pic lazy" style="background-image: url('pic.png'); background-size: cover; background-position: center; border: 5px solid #fff; border-radius: 50%;"></div>
        <span class="avatar-status stat-s fa fa-circle" style="display:flex;align-items:center;justify-content:center;font-size:14px;"></span>
      </div>

      <div class="user-info">
        <div class="name-row">
          <h2 class="user-name">علي</h2>
          <span class="verified">✓</span>
          <div class="rank-badge user-pow upro-membership-badge">👑 برونزي</div>
          <span class="stars rating-box star"><span class="active">★</span><span class="active">★</span>★★★</span>
        </div>

        <div class="u-msg">لست نصاً يمكن ازالة انا الفكرة </div>

        <div class="exp-row">

        </div>

      </div>
      <footer class="footer-actions">
        <button class="action-btn gift prf ffff">♥ إعجاب</button>
        <button class="action-btn prf unot">🔔 تنبيه</button>

        <button class="action-btn primary prf upm">💬 رسالة</button>
      </footer>
    </section>

    <section class="main-stats">
      <div class="stat-card">
        <div class="stat-icon">👥</div>
        <div class="stat-data"><strong class="upro-followers-count">0</strong><span>متابعون</span></div>
      </div>
      <div class="stat-card points">
        <div class="stat-icon">⭐</div>
        <div class="stat-data"><strong class="upro-points-value">5</strong><span>نقاط</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:#ffe8ef;color:#ff3f6c">♥</div>
        <div class="stat-data"><strong class="ulike">0</strong><span>إعجابات</span><div class="upro-likes-value hidden">0</div></div>
      </div>
    </section>

    <section class="mini-stats">
      <div class="mini-stat">الهدايا <b class="upro-gifts-received-count">0</b></div>
      <div class="mini-stat">إعجاب الحائط <b class="red upro-wall-likes-count">0</b></div>
      <div class="mini-stat">يتابع <b class="upro-following-count">0</b></div>
      <div class="mini-stat">الذهب <b class="gold upro-coins-value">0</b></div>
    </section>
    <button class="action-btn friend upro-follow-btn" data-following="false">👥 متابعة</button>
    <div class="profile-views upro-visitors-container" onclick="openProfileVisitors();"><span class="notify-dot upro-visitors-badge hidden">2</span> مشاهدات البروفايل 👁 <span class="view-count upro-visitors-total">2</span>
    </div>
    <section class="rank-box upro-auto-progress hidden">
      <div class="rank-visual">
        <div class="big-medal">🏅</div><span>برونزي</span>
      </div>
      <div class="rank-content">
        <h3 class="upro-auto-progress-heading">الترقية التالية</h3>
        <div class="rank-meta"><span class="upro-auto-progress-title">نحو ترقية رتبة برونزي</span><span class="percent upro-auto-progress-percent">50%</span></div>
        <div class="progress"><span class="upro-auto-progress-fill"></span></div>
        <p class="rank-note"><span class="upro-auto-progress-current">الحالي: عضو / 5 نقطة</span> <b class="upro-auto-progress-remaining">المتبقي: 5 نقطة</b></p>
      </div>
    </section>



    <div class="section-title">
      <div class="title-side">الإنجازات 🏆</div><a href="#">عرض كل الإنجازات</a>
    </div>

    <section class="achievements">
      <article class="achievement-card"><span class="ach-bubble">100</span>
        <div class="ach-icon">💬</div>
        <h4>محادث نشط</h4>
        <p>أرسلت 100 رسالة</p>
      </article>
      <article class="achievement-card"><span class="ach-bubble">500</span>
        <div class="ach-icon">👍</div>
        <h4>مثير للإعجاب</h4>
        <p>حصلت على 500 إعجاب</p>
      </article>
      <article class="achievement-card"><span class="ach-bubble">7</span>
        <div class="ach-icon">🔥</div>
        <h4>أسبوع نشط</h4>
        <p>نشط لمدة 7 أيام</p>
      </article>
    </section>

    <div class="section-title">
      <div class="title-side">الشارات <span class="purple-dot"></span></div>
    </div>

    <section class="badges-row">
      <div class="badge-hex" style="background:linear-gradient(135deg,#7c3aed,#5b21b6)">✦</div>
      <div class="badge-hex" style="background:linear-gradient(135deg,#2563eb,#1d4ed8)">◆</div>
      <div class="badge-hex" style="background:linear-gradient(135deg,#92400e,#b45309)">✦</div>
      <div class="badge-hex add">+</div>
    </section>

    <section class="highest-rank">
      <div class="highest-info">
        <div class="highest-medal">🏅</div>
        <div>
          <h4>برونزي</h4>
          <p>تم الوصول إليها في 20 مايو 2024</p>
        </div>
      </div>
      <div class="highest-title">أعلى رتبة تم الوصول إليها 📈</div>
    </section>


  </main>
HTML;

file_put_contents('new-upro-v5.html', $html);

$c = file_get_contents('public/index.ejs');
$s = strpos($c, '<style id="upro-modern-styles">');
$endStr = '<div class="overflow-hidden rounded-2xl bg-white shadow-sm">';
$e = strpos($c, $endStr, $s);

if ($s !== false && $e !== false) {
    $c = substr($c, 0, $s) . $html . "\n" . substr($c, $e);
    file_put_contents('public/index.ejs', $c);
    echo "Replaced successfully!\n";
} else {
    echo "Could not find bounds!\n";
}
