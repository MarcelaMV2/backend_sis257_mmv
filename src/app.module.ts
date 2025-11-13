import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ArtistasModule } from './artistas/artistas.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GenerosModule } from './generos/generos.module';
import { AlbumesModule } from './albumes/albumes.module';
import { CancionesModule } from './canciones/canciones.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { ListasReproduccionModule } from './listas_reproduccion/listas_reproduccion.module';
import { ListasCancionesModule } from './listas_canciones/listas_canciones.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      //host: 'localhost',
      //port: 5432,
      //username: 'usr_music',
      //password: '123456',
      //database: 'music',
      entities: [__dirname + '*/**/entities/*.(ts|js)'], //recopila toda la entidades de la carpeta entities
      synchronize: true, //modo desarrollo cuando estamos en produccion se agrega false
      autoLoadEntities: true,
      /**esto se pone */
      ssl: { rejectUnauthorized: false },
    }),
    ArtistasModule,
    GenerosModule,
    AlbumesModule,
    CancionesModule,
    UsuariosModule,
    ListasReproduccionModule,
    ListasCancionesModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
