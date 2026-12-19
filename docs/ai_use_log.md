# AI 사용 기록 — AI 미사용 선언 논문 (Frontiers)

논문의 AI 사용 선언문 작성과 Auctora 분석용 기록. 사용 도구: Claude (Anthropic, Claude Opus 5.5, claude.ai 프로젝트 "의사"). 검증용 보조 도구: Google Gemini.

## 기록 원칙
- 날짜, 연구 단계, AI가 한 일, 저자(사용자)가 한 일/결정한 것을 구분해 적는다.
- 최종 판단과 책임은 저자에게 있음.

## 2026-12-13 (일)

| 단계 | AI가 한 일 | 저자가 한 일·결정 |
| --- | --- | --- |
| 학습 | 논문 작성 10단계 로드맵과 1단계(PICO, FINER) 설명 | 단계별 학습 요청 |
| 1. 연구 질문 | 처음 질문("AI 미사용·최소 사용 선언 논문이 늘고 있나")을 PICO로 재구성, 분모·기준점 문제 지적 | 주제 제안; 전체 논문 수 증가도 AI 영향 아니냐고 문제 제기 |
| 1. 연구 질문 | 웹 검색으로 선행연구(Kobak 등, PNAS, 의학교육 연구 등) 확인, 비율 지표·분모 선택지 설명 | 비율 기준 설계 수용 |
| 2. 문헌 검색 | PubMed 검색식 작성·수정(LLM* 와일드카드 오류 수정), 검색 링크 생성 | PubMed 검색 실행(264건), 결과 파일 내보내기 |

## 2026-12-14 (월)

| 단계 | AI가 한 일 | 저자가 한 일·결정 |
| --- | --- | --- |
| 2. 스크리닝 | 264건 1차 분류(핵심 12, 방법 참고 7, 배경 23, 제외 222), 스크리닝 시트 작성, 핵심 12건 정보 추출(분야, 논문 수, 기간, 공개율, 미사용 선언 집계) | 12건 순서대로 검토 |
| 2. 문헌 검토 | 12건 각각 초록 한글 요약과 관련성 가이드 제시 | 검토 진행, 5번(편지글) 원문 확보 실패 |
| 2. 추가 검색 | 다른 분야 미사용 선언 연구 검색 → UT Southwestern 2026 연구(의학 97,916편, 미사용 선언 15.1%, Frontiers가 71.1%) 발견, 주제 중복 알림 | 다른 분야 선행연구 확인 필요성 제기 |
| 3. 연구 설계 | 반복 단면 설계, 변수 정의, 전수+표본 검증 구조 제안; 방향 3가지 제시 | Frontiers 한정 분석 아이디어 제안; 어휘 검증 분석은 후속연구로 미루기로 결정; "미사용 비율 증가 = 과소 보고 증가" 해석 제시 |
| 3. 연구 설계 | 해석의 한계(정책 기준, 저자 구성, 비교 집단)와 "consistent with" 서술 방식 제안, 분야·국가·용도 추가 분석 제안 | 수용 |
| 4. 윤리 | IRB 불필요 가능성, 데이터 라이선스, 자기 AI 사용 선언 필요성 설명 | AI 사용 기록을 문서로 남겨 Auctora로 분석하기로 함 |
| 1·2 재검토 | 주제 변경에 따라 Frontiers 관련 선행연구 재검색, 보완 PubMed 검색식 작성 | 주제 변경 후 1·2단계 재검토 필요성 제기, 보완 검색 실행(20건) |
| 2. 원문 검토 | Jarrett 등 2026 원문 PDF 전문 읽고 Frontiers 관련 결과·데이터 공개 여부·한계 정리; 보완 검색 20건 분류 | 원문 PDF 확보·첨부 |
| 3. 연구 설계 | Jarrett 수치로 Frontiers 양식 도입 시기 역산(2025년 이미 약 84%), 템플릿 기본값 문제 사례 검색 | 도입 시기 질문 |
| 3. 연구 설계 단순화 | 가장 단순한 버전 제안: 2025년 이후 Frontiers 논문의 분기별 "AI 미사용" 선언 비율 추세, 그래프 1개, Research Letter 형식 | 복잡해진 설계를 처음부터 단순하게 다시 생각하자고 요청, 단순 버전 확정 |
| 5. 데이터 수집 | Europe PMC 검색으로 분기별 건수를 세는 방법 제안, 시범 검색 링크 작성 | — |
| 5. 데이터 수집 (시범) | 사용자 Chrome(Claude in Chrome)으로 Europe PMC API 조회: Frontiers(DOI 10.3389) 2024~2026 분기별 전체 논문 수와 "Generative AI statement" 섹션 수 집계, 원문 XML 확인으로 템플릿 문구 변화 확인, 문구 검색 방식이 사용/미사용을 구분하지 못함을 발견 | 직접 조회 요청, 브라우저 연결 |
| 5. 데이터 수집 (표본) | 표본 설계(2단계 무작위, 분기당 200편, 시드 고정)와 수집·분류 코드 작성·실행(사용자 Chrome), 분류 규칙 오류(AI 주제 본문 섹션 오인) 발견·수정, 분기별 비율·95% CI·추세 검정 계산, 그래프 작성, 결과 문서화 | 표본 분석 진행 승인, Chrome 실행 유지 |
| 5. 데이터 정리 | 원문 미수집 논문 재수집, 최종 분류 CSV 생성·다운로드(사용자 컴퓨터), 재확인 대상 51편 중 정정 공지 28편 제외 규칙 제안, 23편 재확인 시트 작성 | CSV 다운로드 요청, CSV 첨부 |
| 5. 재확인 | 23편 원문을 다시 열어 선언 판정(미사용 11, 사용 5, 선언 없음 7), 시트 기입, 최종 수치 재계산(분석 1,152편) | 1편(PMC12331592) 직접 확인 후 나머지를 Claude가 확인하도록 요청 |
| 5. 검증 | — | Claude 판정 중 5편을 직접 원문으로 열어 확인 |
| 5. 통계 설명 | Wilson 신뢰구간, Cochran-Armitage 추세 검정, STROBE를 우리 데이터 예시로 설명 | 추가 설명 요청 |
| 6. 원고 작성 | 원고 문서 생성; 서론·방법·결과(그래프 포함)·고찰·참고문헌·AI 사용 선언 초안을 한국어로 작성(영어 초안은 서론만 작성 후 한국어로 교체), 각주 2개, 참고문헌 서지 확인 | 섹션별 순차 작성 요청; 한국어 먼저 쓰고 마지막에 영어로 옮기기로 결정; "STROBE 지침을 따랐다" → "준용했다" 직접 수정; 서론에 원래 예상을 밝히고 고찰에서 그 예상에 답하도록 요청; 고찰 2문단 해석을 더 풀어 쓰도록 요청; 제외 논문 설명을 각주로 달도록 요청 |
| 6. 참고문헌 검증 | 검증 체크리스트 시트 작성(DOI 링크, 검색어, 인용 내용, 근거 출처), 사용자 화면을 보며 대조 결과 확인, [5] 제목 앞 "The" 오류 수정 | AI 참고문헌 오류 가능성 제기; 5개 참고문헌을 원문 페이지에서 직접 서지·내용 대조 |
| 5. 통계 검증 | 통계 입력값, 식(Wilson, Cochran-Armitage), 엑셀·R·Python 코드와 기대 결과 정리 | 입력값과 식을 Google Gemini에 따로 넣어 결과를 알리지 않은 채(blind) 재계산, 모든 결과 일치 확인 |
| 6. 원고 수정 | AI 사용 선언 오타("도울다"→"도왔다") 수정, 각주 1의 "투고 전 재수집 예정" 문장 삭제 | 오타 발견; 재수집 없이 문장만 지우기로 결정 |
| 6. 영어 번역 | 한국어판을 유지한 채 영어판 문서를 따로 만들고 전체 번역, 영어 그래프 작성; 코크란-아미티지 검정의 표본 크기 질문에 답하며 날짜 군집 효과를 잠재적 한계로 제시 | 영어판 별도 작성 요청; 검정의 n 충분성 질문 |
| 기록 보관 | 원고(한·영), 데이터, 코드, 문헌 파일, AI 사용 기록, 대화 요약을 저장소용으로 정리 | 전체 대화와 관련 자료를 비공개 GitHub 저장소에 올리도록 요청 |
| 5. 민감도 분석 | 날짜 군집 효과를 쉬운 비유로 설명; 원자료로 분석 표본 1,152편을 재구성해 로지스틱 회귀 + 발행일 군집 강건 표준오차 계산(code/cluster_sensitivity.py), 결과를 원고(방법·결과·한계, 한·영)에 반영 | 한계 문장 추가 결정, 민감도 분석 설명 요청 후 실행 승인 |
| 기록 보관 | 비공개 GitHub 저장소에 커밋·푸시 | 저장소 생성, Claude 앱 접근 권한 부여 |
| 7. STROBE 점검 | STROBE 22개 항목으로 원고 점검, 체크리스트 시트 작성(충족 17, 해당 없음 4, 보완 12) | 항목별로 함께 검토하기로 함; 재정 지원 없음 확인; 저장소 공개 전환 방침 |
| 7. 제목(1a) | 제목 후보 3개 제시; 비율은 줄었지만 편수는 늘었다는 점을 추정치로 확인, 제목에 "비율"을 넣은 후보와 고찰 문장 제안·반영(한·영) | "감소 안 했는데 저렇게 해도 되냐"고 문제 제기(편수 증가 지적), 1번 제목과 고찰 문장 선택 |
| 7. STROBE 1b~14a | 구조화 초록(한·영) 작성; 자료 수집일, 결과·노출변수 정의, 표본 크기 근거(실무적 결정임을 밝히고 정밀도 제시), 소프트웨어 명시; 논문 유형 분포 집계와 유형 보정 분석(OR 0.65 유지), 부록 표 1 작성 | 항목별 승인; 표본 크기를 사전 계산한 것처럼 쓰지 않도록 한 표현 수용; 용어(종설, 사설, 단신) 질문 |
| 7. STROBE 15~22 | 부록 표 2(분기별 수치), 본문 신뢰구간 추가; 한계 2개(Europe PMC 전문 범위, 분류 오류와 비뚤림 방향) 추가; 재정 지원·이해 상충·자료 공개 문단 작성; 저장소 라이선스 파일 추가; 원고 유형(단신·Research Letter·원저)과 용어 설명 | 재정 지원 없음; Auctora 개발을 이해 상충으로 밝히기로 결정; 분량이 늘면 Research Letter 형식을 고집하지 않기로 함 |
| 9. 저널 선택 | 후보 저널 규정 조사(Science Editing, European Science Editing, JAMA Network Open, JAMA, JAMA Internal Medicine), 비용·형식·AI 규정 정리; JAMA 2026 선행연구 2편(Perlis 등, AlFayyad 등) 찾아 서론·참고문헌에 추가(한·영) | JAMA를 원함; JAMA Network Open은 게재료(4,000달러) 때문에 제외; JAMA Internal Medicine 주제 적합성 질문; JAMA 본지 → Science Editing 순서로 결정 |
| 9. JAMA판 작성 | JAMA 본지 Research Letter 규정(800단어, 초록 없음, 표시물 2개, 참고문헌 10개, AI 공개는 Acknowledgment, AI가 참고문헌 생성·형식화 금지)에 맞춘 영어판 새 문서 작성(본문 629단어), 그림 재작성, eMethods 부록 | 축약 방향 승인 |
| 5. 독립 재분류 | 블라인드 재분류 시트 작성(23편, 순서 섞음, Claude 판정 숨김), 저자 판정과 비교(일치 21/23, κ 0.87), 불일치 2편 원문 선언 재확인, 원고 4곳 수정 | "독립적 검증" 표현이 과장이라고 지적; 23편 전부 Claude 판정을 보지 않고 직접 분류; 불일치 2편은 원문 재확인 후 미사용으로 합의 |
| 9. 프리프린트 | 프리프린트 장단점과 서버(medRxiv, MetaArXiv) 비교 | 프리프린트 게시 결정 |
| 9. 자료 공개 | 저장소 정리(drafts/submitted, README 기준판 명시), GitHub 릴리스 문구와 Zenodo 연결 절차 안내, 발급 DOI를 원고 네 곳에 반영 | Auctora를 고려해 원고 작성 과정까지 공개하기로 결정; 저장소 공개 전환, Zenodo 연결, v1.0.0 릴리스(버전 DOI 10.5281/zenodo.25186135, 개념 DOI 10.5281/zenodo.25186134); ORCID 0009-0004-4982-1886 제공 |
| 8. 참고문헌 | Zotero 사용법 안내(DOI로 불러오기, AMA 형식, Google Docs 연동), 서지 오류 확인 도움 | Zotero 설치, DOI 7개 직접 불러오기, STROBE 첫 저자 이름(von Elm) 수정 |
| 8. 참고문헌 검증 (2026-12-15) | Claude in Chrome으로 Jarrett 원문 확인(권·논문 번호 미배정, 71.1% 수치 일치); JAMA·PubMed는 봇 확인으로 접근하지 못함 | Perlis(3.3%)와 AlFayyad(5.7%) 원문 직접 확인, 서지 일치 확인 |
| 8. 참고문헌 (Zotero) | JAMA판을 Google Docs로 생성(Drive 연결), Zotero 인용 위치 안내, 생성된 목록을 읽어 AMA 형식과 다른 서지 정보(쪽 범위, 제목 대소문자) 지적 | Google Docs에서 Zotero로 본문 인용 6곳과 참고문헌 목록 직접 생성(AMA 11판), Zotero 서지 정보 직접 수정 |
| 9. 자료 공개·프리프린트 (2026-12-15) | 최종 PDF 생성(Google Docs), 저장소 갱신, v1.1.0 릴리스 문구 작성(세션 권한상 릴리스 생성 불가), MetaArXiv 입력 항목 안내 | v1.1.0 릴리스 직접 발행(Zenodo 자동 보관), MetaArXiv 제출, OSF 프로필 이름 수정 |
| 9. JAMA 투고 준비 | JAMA 투고 규정 재확인, 커버 레터·eMethods 부록(Word)·STROBE 체크리스트·벡터 그림 작성 | 커버 레터 연락처 직접 입력 예정, 투고 시점 결정 |

## 2026-12-15 — Similarity (plagiarism) self-check
- AI (Claude) compared the JAMA Research Letter text with cited references using 5-word n-gram overlap computed in the browser: Jarrett (Springer page), Kobak (Sci Adv full text), He & Bu (PNAS full text), Linardon (Europe PMC abstract), STROBE (Europe PMC abstract). Overlapping runs of ≥5 words: 0 for all.
- Perlis and AlFayyad (JAMA Netw Open) not checked: publisher site blocked automated access.
- Five distinctive manuscript sentences were web-searched in quotes; no matching text found.
- Limitation: not a commercial similarity check (e.g., iThenticate); the journal runs its own check at submission.

## 2026-12-16 — JAMA submission
- Submitted to JAMA as a Research Letter (manuscript JAMA26-14204). Claude formatted the Word manuscript (double spacing, page order, title page with word count 662), fixed the cover letter to 1 page, and guided the author through the online submission form; the author entered and approved all fields.
- Content Creation (AI use) disclosed as "Yes"; conflict of interest (Auctora) disclosed; data/code sharing statement points to Zenodo 10.5281/zenodo.25186134.

## 2026-12-19 — JAMA decision and European Science Editing version
- JAMA declined the Research Letter without external review (18 Dec 2026).
- Claude compared meta-research journals (fees, formats); the author chose European Science Editing (diamond OA).
- Claude expanded the long English version into an ESE original article (structured abstract, UK spelling, end matter per ESE instructions), redrew Figure 1 (label "non-use"; AI-assisted plotting disclosed in caption), and drafted Supplementary Files 1–2 and a cover letter declaring the MetaArXiv preprint. The author reviews and approves before submission.

## 2026-12-19 — European Science Editing submission
- Submitted to European Science Editing as an Original Article (submission #228406; conventional peer review). Claude filled the EASE Interactive Checklist (signature inserted from the author's handwritten signature; AI-related optional items left unticked because they did not apply), split it into the Ethics Checklist and the Contributions/COI form, added an AI statement to the Acknowledgements, dated the cover letter, uploaded the files to the author's Google Drive and guided each submission step. The author entered and approved all fields.
