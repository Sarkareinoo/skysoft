<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    public function test_home_renders_the_home_page(): void
    {
        $response = $this->get(route('home'));

        $response->assertInertia(fn (Assert $page) => $page->component('home'));
    }

    public function test_marketing_pages_have_clean_routes(): void
    {
        $pages = [
            '/about' => 'about',
            '/services' => 'service',
            '/products' => 'product',
            '/testimonials' => 'testimonials',
            '/contact' => 'contact',
        ];

        foreach ($pages as $url => $component) {
            $this->get($url)
                ->assertInertia(fn (Assert $page) => $page->component($component));
        }
    }
}
