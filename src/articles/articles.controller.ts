import { Body,Controller, Get, Param, Post, Put} from '@nestjs/common';

interface Article{
    title: string;
    id: number;
    Author: string;
    content: string;
    }

let articles: Article[]=[
    {
        id: 1,
        title: "Article_1",
        Author: "Jamr",
        content: "Article_1",
    },
    {
        id: 2,
        title: "Article_2",
        Author: "Michael",
        content: "Article_2",
    },
]
@Controller('articles')
export class ArticlesController {
    @Get()
    findAll(): Article[]{
        return articles;
        }
    @Get(':id')
    findOne(@Param('id')id: string): Article | undefined{
        return articles.find((article)=> article.id === Number(id));
        }
    @Post()
    createArticle(@Body() body:any ): Article{
        const newArticle: Article={
            id: articles.length + 1,
            title: body.title,
            Author: body.Author,
            content: body.content,
            };
        articles.push(newArticle);
        return newArticle;
        }
     @Put(':id')
      updateArticle(@Param('id') id: string, @Body() body: any): Article | { message: string } {
        const index = articles.findIndex((article) => article.id === Number(id));

        if (index === -1) {
          return { message: 'Article not found' };
        }

        articles[index] = {
          id: articles[index].id,
          title: body.title,
          Author: body.Author,
          content: body.content,
        };

        return articles[index];
      }

}