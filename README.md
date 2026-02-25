# Deno Pizza API

Deno와 Oak 프레임워크를 사용한 피자 REST API 서버입니다.

## 기술 스택

- **런타임:** Deno
- **프레임워크:** Oak
- **데이터베이스:** MySQL
- **ORM:** DenoDB

## 프로젝트 구조

```
deno-pizza-api/
├── app.ts                # 앱 진입점
├── database.ts           # MySQL 데이터베이스 연결 설정
├── deno.json             # Deno 설정 파일
├── init.sql              # 데이터베이스 초기화 SQL
├── scripts.config.ts     # 스크립트 설정
├── .env                  # 환경 변수
└── src/
    ├── routes/
    │   └── routes.ts     # 메인 라우터
    └── pizza/
        ├── pizza.ts      # 피자 모델
        ├── controllers.ts # 피자 컨트롤러
        └── routes.ts     # 피자 라우트
```

## 시작하기

### 사전 요구사항

- [Deno](https://deno.land/) 설치
- MySQL 서버 실행

### 데이터베이스 설정

1. MySQL에 `denopizza` 데이터베이스를 생성합니다.
2. `init.sql` 파일을 실행하여 테이블을 초기화합니다.

```bash
mysql -u denopizza -p denopizza < init.sql
```

### 환경 변수

`.env` 파일에서 설정을 변경할 수 있습니다.

| 변수 | 설명 | 기본값 |
|---|---|---|
| `PORT` | 서버 포트 | `3000` |
| `MYSQL_DATABASE` | DB 이름 | `denopizza` |
| `MYSQL_HOST` | DB 호스트 | `127.0.0.1` |
| `MYSQL_USERNAME` | DB 사용자명 | `denopizza` |
| `MYSQL_PASSWORD` | DB 비밀번호 | `denopizza` |
| `MYSQL_PORT` | DB 포트 | `3306` |

### 실행

```bash
denon dev    # 개발 모드
denon start  # 프로덕션 모드
```

## API 엔드포인트

### 헬스 체크

| 메서드 | 경로 | 설명 |
|---|---|---|
| `GET` | `/v1/ping` | 서버 상태 확인 |

### 피자 CRUD

| 메서드 | 경로 | 설명 |
|---|---|---|
| `GET` | `/v1/pizza` | 모든 피자 조회 |
| `GET` | `/v1/pizza/:id` | 특정 피자 조회 |
| `POST` | `/v1/pizza` | 새 피자 생성 |
| `PATCH` | `/v1/pizza/:id` | 피자 정보 수정 |
| `DELETE` | `/v1/pizza/:id` | 피자 삭제 |

### 요청/응답 예시

**피자 생성**

```bash
curl -X POST http://localhost:4000/v1/pizza \
  -H "Content-Type: application/json" \
  -d '{"name": "마르게리타", "description": "토마토 소스와 모짜렐라 치즈"}'
```

**모든 피자 조회**

```bash
curl http://localhost:4000/v1/pizza
```

### 피자 모델

| 필드 | 타입 | 설명 |
|---|---|---|
| `id` | `int` (PK, Auto Increment) | 피자 고유 ID |
| `name` | `varchar(255)` | 피자 이름 |
| `description` | `varchar(255)` | 피자 설명 |
