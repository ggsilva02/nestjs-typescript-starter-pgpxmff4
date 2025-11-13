import { Test, TestingModule } from '@nestjs/testing';
import * as request from 'supertest';
import { INestApplication } from '@nestjs/common';
import { AppModule } from '../src/app.module';


describe('DescarteController (e2e)', () => {
let app: INestApplication;


beforeAll(async () => {
const moduleFixture: TestingModule = await Test.createTestingModule({ imports: [AppModule] }).compile();
app = moduleFixture.createNestApplication();
await app.init();
});


afterAll(async () => {
await app.close();
});


it('/ (GET)', () => {
return request(app.getHttpServer()).get('/').expect(200).expect({ ok: true, msg: 'API Descarte - OK' });
});
});