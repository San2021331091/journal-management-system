import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { StoreModule } from './common/store.module';
import { AuthModule } from './auth/auth.module';
import { ArticlesModule } from './articles/articles.module';
import { IssuesModule } from './issues/issues.module';
import { SubmissionsModule } from './submissions/submissions.module';
import { EditorModule } from './editor/editor.module';
import { ReviewsModule } from './reviews/reviews.module';

@Module({
  imports: [StoreModule, AuthModule, ArticlesModule, IssuesModule, SubmissionsModule, EditorModule, ReviewsModule],
  controllers: [AppController],
})
export class AppModule {}
