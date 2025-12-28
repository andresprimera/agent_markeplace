import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { ChannelModality, ChannelDirection } from '../src/channels/channel.schema';

describe('ChannelsController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('/channels (POST)', () => {
    it('should create a new channel with valid data', () => {
      return request(app.getHttpServer())
        .post('/channels')
        .send({
          key: 'test_whatsapp',
          name: 'Test WhatsApp',
          modalities: [ChannelModality.CHAT],
          directions: [ChannelDirection.INBOUND, ChannelDirection.OUTBOUND],
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('_id');
          expect(res.body.key).toBe('test_whatsapp');
          expect(res.body.name).toBe('Test WhatsApp');
          expect(res.body.modalities).toEqual(['chat']);
          expect(res.body.directions).toEqual(['inbound', 'outbound']);
          expect(res.body).toHaveProperty('createdAt');
          expect(res.body).toHaveProperty('updatedAt');
        });
    });

    it('should create a voice channel', () => {
      return request(app.getHttpServer())
        .post('/channels')
        .send({
          key: 'test_voice',
          name: 'Test Voice',
          modalities: [ChannelModality.VOICE],
          directions: [ChannelDirection.INBOUND],
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.modalities).toEqual(['voice']);
          expect(res.body.directions).toEqual(['inbound']);
        });
    });

    it('should fail with missing required fields', () => {
      return request(app.getHttpServer())
        .post('/channels')
        .send({
          key: 'incomplete',
          name: 'Incomplete Channel',
        })
        .expect(400)
        .expect((res) => {
          expect(res.body.message).toEqual(
            expect.arrayContaining([
              expect.stringContaining('modalities'),
              expect.stringContaining('directions'),
            ])
          );
        });
    });

    it('should fail with invalid modality enum value', () => {
      return request(app.getHttpServer())
        .post('/channels')
        .send({
          key: 'invalid_modality',
          name: 'Invalid Modality',
          modalities: ['invalid_type'],
          directions: [ChannelDirection.INBOUND],
        })
        .expect(400)
        .expect((res) => {
          expect(res.body.message).toEqual(
            expect.arrayContaining([
              expect.stringContaining('modalities must be one of the following values'),
            ])
          );
        });
    });

    it('should fail with invalid direction enum value', () => {
      return request(app.getHttpServer())
        .post('/channels')
        .send({
          key: 'invalid_direction',
          name: 'Invalid Direction',
          modalities: [ChannelModality.CHAT],
          directions: ['invalid_direction'],
        })
        .expect(400)
        .expect((res) => {
          expect(res.body.message).toEqual(
            expect.arrayContaining([
              expect.stringContaining('directions must be one of the following values'),
            ])
          );
        });
    });

    it('should fail with empty modalities array', () => {
      return request(app.getHttpServer())
        .post('/channels')
        .send({
          key: 'empty_modalities',
          name: 'Empty Modalities',
          modalities: [],
          directions: [ChannelDirection.INBOUND],
        })
        .expect(400);
    });

    it('should fail with empty directions array', () => {
      return request(app.getHttpServer())
        .post('/channels')
        .send({
          key: 'empty_directions',
          name: 'Empty Directions',
          modalities: [ChannelModality.CHAT],
          directions: [],
        })
        .expect(400);
    });

    it('should reject non-whitelisted properties', () => {
      return request(app.getHttpServer())
        .post('/channels')
        .send({
          key: 'extra_props',
          name: 'Extra Props',
          modalities: [ChannelModality.CHAT],
          directions: [ChannelDirection.INBOUND],
          extraProperty: 'should not be allowed',
        })
        .expect(400)
        .expect((res) => {
          expect(res.body.message).toEqual(
            expect.arrayContaining([
              expect.stringContaining('property extraProperty should not exist'),
            ])
          );
        });
    });
  });

  describe('/channels (GET)', () => {
    it('should return an array of channels', () => {
      return request(app.getHttpServer())
        .get('/channels')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });
  });

  describe('/channels/:id (GET)', () => {
    it('should return a single channel by id', async () => {
      // First create a channel
      const createResponse = await request(app.getHttpServer())
        .post('/channels')
        .send({
          key: 'test_get_by_id',
          name: 'Test Get By ID',
          modalities: [ChannelModality.CHAT],
          directions: [ChannelDirection.INBOUND],
        });

      const channelId = createResponse.body._id;

      // Then fetch it
      return request(app.getHttpServer())
        .get(`/channels/${channelId}`)
        .expect(200)
        .expect((res) => {
          expect(res.body._id).toBe(channelId);
          expect(res.body.key).toBe('test_get_by_id');
        });
    });

    it('should return 404 for non-existent channel', () => {
      return request(app.getHttpServer())
        .get('/channels/000000000000000000000000')
        .expect(404);
    });
  });

  describe('/channels/:id (PUT)', () => {
    it('should update a channel', async () => {
      // First create a channel
      const createResponse = await request(app.getHttpServer())
        .post('/channels')
        .send({
          key: 'test_update',
          name: 'Test Update',
          modalities: [ChannelModality.CHAT],
          directions: [ChannelDirection.INBOUND],
        });

      const channelId = createResponse.body._id;

      // Then update it
      return request(app.getHttpServer())
        .put(`/channels/${channelId}`)
        .send({
          name: 'Updated Name',
          directions: [ChannelDirection.INBOUND, ChannelDirection.OUTBOUND],
        })
        .expect(200)
        .expect((res) => {
          expect(res.body.name).toBe('Updated Name');
          expect(res.body.directions).toEqual(['inbound', 'outbound']);
          expect(res.body.key).toBe('test_update'); // Should remain unchanged
        });
    });

    it('should return 404 when updating non-existent channel', () => {
      return request(app.getHttpServer())
        .put('/channels/000000000000000000000000')
        .send({ name: 'Updated' })
        .expect(404);
    });
  });

  describe('/channels/:id (DELETE)', () => {
    it('should delete a channel', async () => {
      // First create a channel
      const createResponse = await request(app.getHttpServer())
        .post('/channels')
        .send({
          key: 'test_delete',
          name: 'Test Delete',
          modalities: [ChannelModality.CHAT],
          directions: [ChannelDirection.INBOUND],
        });

      const channelId = createResponse.body._id;

      // Then delete it
      await request(app.getHttpServer())
        .delete(`/channels/${channelId}`)
        .expect(204);

      // Verify it's gone
      return request(app.getHttpServer())
        .get(`/channels/${channelId}`)
        .expect(404);
    });

    it('should return 404 when deleting non-existent channel', () => {
      return request(app.getHttpServer())
        .delete('/channels/000000000000000000000000')
        .expect(404);
    });
  });
});
