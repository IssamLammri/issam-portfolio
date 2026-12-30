<?php

namespace App\Tests\Controller;

use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;
use Symfony\Component\BrowserKit\Cookie;

final class BlogControllerTest extends WebTestCase
{
    public function testLocaleRedirectRespectsVisitorPreference(): void
    {
        $client = static::createClient();
        $client->setServerParameter('HTTP_ACCEPT_LANGUAGE', 'en-GB,en;q=0.9,fr;q=0.8');
        $client->request('GET', '/?ref=blog');
        self::assertResponseRedirects('/en/?ref=blog', 302);
        self::assertContains('Accept-Language', $client->getResponse()->getVary());
        self::assertContains('Cookie', $client->getResponse()->getVary());

        $client->getCookieJar()->set(new Cookie('portfolio_lang', 'fr'));
        $client->request('GET', '/');
        self::assertResponseRedirects('/fr/', 302);

        $client->getCookieJar()->set(new Cookie('portfolio_lang', 'unexpected'));
        $client->request('GET', '/');
        self::assertResponseRedirects('/en/', 302);
    }

    public function testLegacyBlogEditorIsNotPublic(): void
    {
        $client = static::createClient();
        foreach (['/blog/new', '/blog/1/edit'] as $url) {
            $client->request('GET', $url);
            self::assertResponseStatusCodeSame(404);
        }
    }
}
