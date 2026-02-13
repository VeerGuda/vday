/**
 * Google Drive assets – events-config.js stays unchanged; paths like "Assets/filename"
 * are resolved to Drive URLs using the mapping below.
 *
 * How to get a file ID:
 * 1. Open your Google Drive "assets" folder.
 * 2. Right-click a file → Share → "Copy link".
 * 3. The link looks like: https://drive.google.com/file/d/XXXXXXXXXX/view?usp=sharing
 * 4. The file ID is the part between /d/ and /view (XXXXXXXXXX).
 * 5. Add it below with the exact filename (same as in events-config): "filename.ext": "XXXXXXXXXX"
 *
 * Ensure each file is shared so "Anyone with the link" can view.
 */

const USE_GOOGLE_DRIVE_ASSETS = true;

const DRIVE_FILE_IDS = {
  "2022_11_13.PNG": "https://drive.google.com/file/d/1CjfJvSiRMSiutSfcDMe6KXDYuEztHi71/view?usp=drive_link",
  "2022_11_23.png": "https://drive.google.com/file/d/1bgGD1fToHGVzjgNgn56rUPv_PPWdM1cU/view?usp=drive_link",
  "2023_2_13.png": "https://drive.google.com/file/d/1gc1e4z87shx2Hjrpqpb0k-TuMOjmR3uQ/view?usp=drive_link",
  "2023_2_16.png": "https://drive.google.com/file/d/1-w1aW36fjgCwhfxLUiL8wcaZWcxpDA1d/view?usp=drive_link",
  "2023_3_26.JPG": "https://drive.google.com/file/d/1H2qn8xzVodi0svqwPmYc4Uh_5j7w5XBn/view?usp=drive_link",
  "2023_04_09.JPG": "https://drive.google.com/file/d/1zpol4breJhWrAExJfX7cvEqbczDjeugl/view?usp=drive_link",
  "2023_4_28.JPG": "https://drive.google.com/file/d/1o46DGUgnJ1o4neQS7Ug_BNsCkqL8BaOg/view?usp=drive_link",
  "2023_6_22.JPG": "https://drive.google.com/file/d/11zv2lEeEVCruBbzirX9g3eHmgGB9Yc89/view?usp=drive_link",
  "2023_6_24.JPG": "https://drive.google.com/file/d/1PMYdJFQg3Xmurwt2dI69bW7f4AM0jWqQ/view?usp=drive_link",
  "2023_07_19.MP4": "https://drive.google.com/file/d/1JTUgBwHQvqa7tqOvQwXOuipqro5RlhZZ/view?usp=drive_link",
  "2023_8_29.png": "https://drive.google.com/file/d/1XUJ7GaCh7PMn01rzLzLkTNylMe_SYRGv/view?usp=drive_link",
  "2023_10_9.MP4": "https://drive.google.com/file/d/1jLyil7uxHR2inq3d8G-awbLzH-AXy-Ri/view?usp=drive_link",
  "2023_10_24.JPG": "https://drive.google.com/file/d/1Knrw4FZ8W5Wp-SII5Pp5mQsgwTf2e04k/view?usp=drive_link",
  "2023_11_21.JPG": "https://drive.google.com/file/d/15WUiuEx0dkWKfjrbhHtyObcneYBuu9do/view?usp=drive_link",
  "2023_11_23.JPG": "https://drive.google.com/file/d/1G1Vy-OWdW0ke5TaI0aOktHQH4ONURgo0/view?usp=drive_link",
  "2023_11_24.JPG": "",  // Add your Drive share link here (used in events-config)
  "2023_12_14.JPG": "https://drive.google.com/file/d/1gzD-SKDpSPd0OEvvq-S2MHYf2S45K7M0/view?usp=drive_link",
  "2023_12_18.MP4": "https://drive.google.com/file/d/1HL1VZbSoZb6so4zfNr1tyySZKgbXgQ5i/view?usp=drive_link",
  "2024_1_20.MP4": "https://drive.google.com/file/d/1vIrpOkDf9GjomaYddt3TyUeiIBf3qQBl/view?usp=drive_link",
  "2024_1_27.MP4": "https://drive.google.com/file/d/1v6gGcl4aWnfjAOGrUWDngQtfihT9Y3fF/view?usp=drive_link",
  "2024_2_5.MP4": "https://drive.google.com/file/d/1Tf-SnlWZf_5GYPlJRCIPNm8U9WMVF5Rr/view?usp=drive_link",
  "2024_3_17.MP4": "https://drive.google.com/file/d/14svJDvCvAmj_LuM4c0WTaLV8HwgxlqoV/view?usp=drive_link",
  "2024_3_22.WEBP": "https://drive.google.com/file/d/1wEmYhazpjHjNStYR3oWGESP2VDCx7aAP/view?usp=drive_link",
  "2024_05_23.MP4": "https://drive.google.com/file/d/1ZXP4Nsw8kQ2Hd7HSmzGTj38JQnwq50j5/view?usp=drive_link",
  "2024_06_08.JPG": "https://drive.google.com/file/d/1miF1NVqkjL2abtjxtqDy6EDVGYTz6flS/view?usp=drive_link",
  "2024_06_23.MP4": "https://drive.google.com/file/d/17T4138RfpDaJ2T2Y1prlKQR2nSlpRCWU/view?usp=drive_link",
  "2024_07_12.JPG": "https://drive.google.com/file/d/1CpiirmYFKsuJvuze9sKVYJq1heFUWr3M/view?usp=drive_link",
  "2024_07_21.MP4": "https://drive.google.com/file/d/1JcylhBseNo0ilZbGNBlc-tZNM_86pv0D/view?usp=drive_link",
  "2024_08_13.JPG": "https://drive.google.com/file/d/1xYlvKukE5zGWWU45WcHiQWBsS2epjjBZ/view?usp=drive_link",
  "2024_08_29.MOV": "https://drive.google.com/file/d/1IFHn8v8_L0-jwZzB-0Tq9L_Kb76vhmwL/view?usp=drive_link",
  "2024_10_13.heic": "https://drive.google.com/file/d/17a2SWlLiD8TKEXERbHA0c8AVn0JEkoQu/view?usp=drive_link",
  "2024_10_18.JPG": "https://drive.google.com/file/d/1AHcM0D2fYIseqZ_IAd8enIVud6HCgduJ/view?usp=drive_link",
  "2024_12_18.MOV": "https://drive.google.com/file/d/1qKd0HAQY7r2s_AZMarznVZq-cD6Ogmhw/view?usp=drive_link",
  "2024_12_28.JPG": "https://drive.google.com/file/d/1SX4UGAWoIHPcPwPwpJ5QoXp3mGzrKG3I/view?usp=drive_link",
  "2025_02_09.HEIC": "https://drive.google.com/file/d/1cDDu9O5UR8LHocjQDS7rQYAsf2EVzRsa/view?usp=drive_link",
  "2025_02_14.MOV": "https://drive.google.com/file/d/1AMsbB5ozLWIx421LhISqPAOVAnz2aXGs/view?usp=drive_link",
  "2025_02_28.MOV": "https://drive.google.com/file/d/1uHYaGeovo7lCHQv-e6CgyxwYgmNo2Fpr/view?usp=drive_link",
  "2025_03_02.MOV": "https://drive.google.com/file/d/1SLGZjoGhqHY22EMG3J6rRgB556CNQtwF/view?usp=drive_link",
  "2025_03_04.MOV": "https://drive.google.com/file/d/1vm-hi-d8Vu2k1sd9HBCHPkVE1dH4ZVWE/view?usp=drive_link",
  "2025_03_16.HEIC": "https://drive.google.com/file/d/1pkIw9oZr30GzDunh897ek5FKdz2-FU0h/view?usp=drive_link",
  "2025_05_04.HEIC": "https://drive.google.com/file/d/1xqnpcoHZH2MQiiMqN6PvlW6CTEb3X2D6/view?usp=drive_link",
  "2025_05_10.MOV": "https://drive.google.com/file/d/1HFADDfNy__sWj4NbmnU9QZIk0CfYr8k3/view?usp=drive_link",
  "2025_05_23.MOV": "https://drive.google.com/file/d/1MZdX2z0c4eEqSk6cF-k4ULb9ox_oWJBk/view?usp=drive_link",
  "2025_07_24.HEIC": "https://drive.google.com/file/d/1owKkrK0ya9cSgUHiGM_nRcFiYq2O1OZQ/view?usp=drive_link",
  "2025_08_02.MOV": "https://drive.google.com/file/d/1ZcWVJS-JNe_loF_sdnFu3v6FvN7AlUGr/view?usp=drive_link",
  "2025_08_31.HEIC": "https://drive.google.com/file/d/12wUo1XyA7T51ArZG1SKVbOUkvT2GJJ9s/view?usp=drive_link",
  "2025_10_04.HEIC": "https://drive.google.com/file/d/1UDdbXsa3xCUrCJnS9agcLA_iNtEWGb8A/view?usp=drive_link",
  "2025_11_24.HEIC": "https://drive.google.com/file/d/1TBa-jAvc9iJm8jlJFH8VHYE7Z1BRZAzh/view?usp=drive_link",
  "2025_12_10.MOV": "https://drive.google.com/file/d/12K07ARU-MBnhOh2d-WF0OwRpYX2h2QnI/view?usp=drive_link",
  "2025_12_11.MOV": "https://drive.google.com/file/d/1mCYriKDpGkQV06toF7hilRPiZaSgj8HU/view?usp=drive_link",
  "2026_01_04.MOV": "https://drive.google.com/file/d/1UM98XhciWZzt_kBtxpfirTb1kIcLnuED/view?usp=drive_link",
  "2026_02_12.MP4": "https://drive.google.com/file/d/1Z5vv9VRSXKyVWqn7XUmBESHP3Cq2PmW1/view?usp=drive_link",
};
